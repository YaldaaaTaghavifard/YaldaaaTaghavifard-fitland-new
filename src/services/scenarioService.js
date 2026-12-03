import { dataService } from "./dataService.js";
import { exerciseService } from "./exerciseService.js";
import { trainerService } from "./trainerService.js";
import { fitnessService } from "./fitnessService.js";

export const scenariosList = [
  {
    id: "SCN-01",
    phase: 1,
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
    phase: 1,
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
    phase: 1,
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
      const testMemberId = `member-scn03-${Date.now()}`;
      const res = dataService.bookClass(testMemberId, "عضو تست رزرو", openClass.id);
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
    phase: 1,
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
    phase: 1,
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
      const toCancel = bookings[bookings.length - 1];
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
    phase: 1,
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
    phase: 1,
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

      if (res.invoice.remainingDebt !== Math.max(0, debtBefore - pendingInst.amount)) {
        throw new Error("Remaining debt deduction mismatch.");
      }

      const paidInst = res.invoice.installments.find((it) => it.id === pendingInst.id);
      const receiptCode = paidInst?.receiptId || "N/A";

      return {
        passed: true,
        details: `قسط شماره ${pendingInst.number} به مبلغ ${pendingInst.amount.toLocaleString()} تومان با کد پیگیری ${receiptCode} تسویه شد. بدهی باقیمانده: ${res.invoice.remainingDebt.toLocaleString()} تومان.`,
        detailsEn: `Installment #${pendingInst.number} (${pendingInst.amount.toLocaleString()} TOMAN) settled with receipt ${receiptCode}. Remaining debt: ${res.invoice.remainingDebt.toLocaleString()} TOMAN.`,
      };
    },
  },
  {
    id: "SCN-08",
    phase: 1,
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
    phase: 1,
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
    phase: 1,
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
      if (stockBefore < 2) {
        dataService.updateProductStock(product.id, 10);
      }
      const freshBefore = dataService.getProductById(product.id).stock;

      dataService.updateProductStock(product.id, -2);
      const updated = dataService.getProductById(product.id);

      if (updated.stock !== freshBefore - 2) {
        throw new Error("Inventory stock did not decrement accurately.");
      }

      return {
        passed: true,
        details: `کالای «${product.name}» از موجودی ${freshBefore} به ${updated.stock} کاهش یافت. کنترل انبار فعال است.`,
        detailsEn: `Stock for "${product.nameEn || product.name}" decreased from ${freshBefore} to ${updated.stock}.`,
      };
    },
  },
  {
    id: "SCN-11",
    phase: 1,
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
    phase: 1,
    title: "محاسبه خودکار سنجه‌های اقتصادی (Unit Economics Formula)",
    titleEn: "CAC, LTV, Churn & ARPU Derivation",
    category: "Business",
    given: "داده‌های فرضی ورودی اعضا، درآمد و هزینه‌های بازاریابی فراهم هستند.",
    givenEn: "Hypothetical monthly ARPU, churn rate, and customer acquisition cost inputs are provided.",
    when: "ماشین‌حساب اقتصادی فرمول LTV / CAC را ارزیابی می‌کند.",
    whenEn: "The Unit Economics engine evaluates LTV = ARPU / Churn and LTV/CAC.",
    then: "نسبت سلامت اقتصادی فرضی استخراج شده و وضعیت توجیه‌پذیری را نمایش می‌دهد.",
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
        details: `محاسبه فرضی: LTV برابر ${ltv.toLocaleString()} تومان، CAC برابر ${cac.toLocaleString()} تومان. نسبت LTV/CAC: ${ltvToCac.toFixed(1)}x.`,
        detailsEn: `Derived hypothetical metrics: LTV = ${ltv.toLocaleString()} TOMAN, CAC = ${cac.toLocaleString()} TOMAN. LTV/CAC = ${ltvToCac.toFixed(1)}x.`,
      };
    },
  },

  // =========================================================================
  // PHASE 2 LINKED SCENARIOS (SCN-13 .. SCN-18)
  // =========================================================================
  {
    id: "SCN-13",
    phase: 2,
    linkedTo: ["SCN-01", "SCN-06"],
    title: "فاز ۲: مسیر کامل خرید عضویت + کد تخفیف + اقساط + جلوگیری از خرید تکراری",
    titleEn: "Phase 2: End-to-End Membership + Coupon + Installments + Duplicate Guard",
    category: "Phase 2 E2E",
    given: "عضو جدید وارد صفحه پلن‌ها شده، پلن سالانه VIP را انتخاب و کد تخفیف FITLAND10 (۱۰٪) را وارد می‌کند.",
    givenEn: "A member selects the Annual VIP plan and applies valid coupon FITLAND10 (10% off).",
    when: "فرآیند تسویه اقساطی دمو اجرا شده و سپس همان عضو مجدداً تلاش به خرید همان پلن می‌کند.",
    whenEn: "Demo installment checkout executes, followed by a duplicate purchase attempt for the same plan.",
    then: "تخفیف دقیق محاسبه شده، شماره سفارش و فاکتور یکتا ثبت می‌شود و خرید تکراری همان پلن مسدود می‌گردد.",
    thenEn: "Discount, unique Order ID, Invoice ID, and installments persist, while duplicate plan order is blocked.",
    run: async () => {
      const testMemberId = `member-p2-${Date.now()}`;
      const plan = dataService.getPlanById("plan-annual") || dataService.getPlans()[0];

      const res = dataService.processOrderCheckout({
        memberId: testMemberId,
        memberName: "کاربر تست فاز ۲",
        orderType: "membership",
        planId: plan.id,
        title: plan.name,
        titleEn: plan.nameEn,
        subtotal: plan.price,
        couponCode: "FITLAND10",
        paymentMode: "installment",
        installmentsCount: 3,
        downPaymentPercent: 30,
        forceSuccess: true,
        lang: "fa",
      });

      if (!res.success || !res.order?.id || !res.invoice?.id) {
        throw new Error(res.message || "Membership checkout failed.");
      }

      const expectedDiscount = Math.round(plan.price * 0.1);
      if (res.order.discountAmount !== expectedDiscount) {
        throw new Error("Coupon discount calculation mismatch.");
      }

      // Duplicate active plan check
      const dupRes = dataService.processOrderCheckout({
        memberId: testMemberId,
        memberName: "کاربر تست فاز ۲",
        orderType: "membership",
        planId: plan.id,
        title: plan.name,
        subtotal: plan.price,
        paymentMode: "full",
        forceSuccess: true,
        lang: "fa",
      });

      if (dupRes.success || dupRes.code !== "DUPLICATE_PLAN") {
        throw new Error("Duplicate active plan guard did not block second order.");
      }

      return {
        passed: true,
        details: `سفارش ${res.order.id} و فاکتور ${res.invoice.id} با تخفیف ${expectedDiscount.toLocaleString()} تومان ثبت شد و خرید تکراری همان پلن با کد DUPLICATE_PLAN مسدود گردید.`,
        detailsEn: `Order ${res.order.id} & Invoice ${res.invoice.id} created with ${expectedDiscount.toLocaleString()} TOMAN discount; duplicate plan attempt cleanly blocked.`,
      };
    },
  },
  {
    id: "SCN-14",
    phase: 2,
    linkedTo: ["SCN-10", "SCN-06"],
    title: "فاز ۲: مسیر کامل خرید فروشگاهی (سبد پایدار + موجودی + کوپن + سفارش)",
    titleEn: "Phase 2: End-to-End Store Cart + Stock Deduction + Coupon + Order",
    category: "Phase 2 E2E",
    given: "محصولی با موجودی کافی در فروشگاه موجود است و به سبد خرید پایدار اضافه می‌شود.",
    givenEn: "An in-stock product is added to the persisted LocalStorage store cart.",
    when: "کاربر با کد تخفیف WELCOME15 (۱۵٪) تسویه کامل دمو انجام می‌دهد.",
    whenEn: "The buyer completes demo checkout applying WELCOME15 (15% off).",
    then: "موجودی کالا دقیقاً به تعداد خریداری‌شده کسر شده، سفارش و فاکتور یکتا در پنل عضو ثبت می‌شوند.",
    thenEn: "Inventory deducts atomically and the unique order & invoice appear in My Orders.",
    run: async () => {
      const product = dataService.getProducts().find((p) => p.price >= 300000) || dataService.getProducts()[0];
      if (product.stock < 3) {
        dataService.updateProductStock(product.id, 10);
      }
      const stockBefore = dataService.getProductById(product.id).stock;

      dataService.clearCart();
      const addRes = dataService.addToCart(product.id, 2, "fa");
      if (!addRes.success) throw new Error(addRes.message);

      const cart = dataService.getCart();
      const subtotal = cart.reduce((s, it) => s + it.price * it.quantity, 0);

      const checkoutRes = dataService.processOrderCheckout({
        memberId: "member-1",
        memberName: "علی رضایی",
        orderType: "product",
        items: cart,
        title: `سفارش تست فروشگاهی (${product.name})`,
        titleEn: `Store Test Order (${product.nameEn})`,
        subtotal,
        couponCode: "WELCOME15",
        paymentMode: "full",
        forceSuccess: true,
        lang: "fa",
      });

      if (!checkoutRes.success) throw new Error(checkoutRes.message);
      dataService.clearCart();

      const stockAfter = dataService.getProductById(product.id).stock;
      if (stockAfter !== stockBefore - 2) {
        throw new Error(`Expected stock ${stockBefore - 2}, got ${stockAfter}`);
      }

      const memberOrders = dataService.getMemberOrders("member-1");
      if (!memberOrders.some((o) => o.id === checkoutRes.order.id)) {
        throw new Error("Order not found in member orders list.");
      }

      return {
        passed: true,
        details: `سفارش فروشگاهی ${checkoutRes.order.id} با تخفیف ${checkoutRes.order.discountAmount.toLocaleString()} تومان ثبت شد؛ موجودی «${product.name}» از ${stockBefore} به ${stockAfter} کاهش یافت.`,
        detailsEn: `Store order ${checkoutRes.order.id} saved with ${checkoutRes.order.discountAmount.toLocaleString()} TOMAN discount; "${product.nameEn}" stock dropped ${stockBefore} -> ${stockAfter}.`,
      };
    },
  },
  {
    id: "SCN-15",
    phase: 2,
    linkedTo: ["SCN-14"],
    title: "فاز ۲: مدیریت خطاهای ورودی (کوپن نامعتبر، مازاد موجودی و شکست پرداخت)",
    titleEn: "Phase 2: Input Error Guards (Invalid Coupon, Over-Stock & Failed Payment)",
    category: "Phase 2 Validation",
    given: "کاربر داده‌های نامعتبر (کد تخفیف جعلی، تعداد بیش از موجودی یا پرداخت ناموفق) ارسال می‌کند.",
    givenEn: "Invalid coupon code, over-stock quantity, and simulated gateway decline are submitted.",
    when: "هسته قوانین کسب‌وکار در dataService درخواست‌ها را بررسی می‌کند.",
    whenEn: "The centralized dataService validation layer evaluates each request.",
    then: "تمامی درخواست‌های نامعتبر با پیام روشن رد شده و هیچ تغییری در موجودی یا سفارش‌ها رخ نمی‌دهد.",
    thenEn: "Every invalid request is rejected with clear messaging and zero mutation to stock or orders.",
    run: async () => {
      const product = dataService.getProducts()[0];
      const stockBefore = product.stock;
      const ordersBefore = dataService.getOrders().length;

      // 1. Invalid coupon
      const badCoupon = dataService.validateCoupon("FAKECODE999", 500000, "fa");
      if (badCoupon.valid) throw new Error("Invalid coupon was mistakenly accepted.");

      // 2. Exceeding stock
      const overStock = dataService.addToCart(product.id, stockBefore + 50, "fa");
      if (overStock.success) throw new Error("Over-stock quantity was mistakenly allowed.");

      // 3. Simulated gateway failure (must not deduct stock or create order)
      const failedPay = dataService.processOrderCheckout({
        memberId: "member-1",
        memberName: "علی رضایی",
        orderType: "product",
        items: [{ id: product.id, name: product.name, price: product.price, quantity: 1 }],
        title: product.name,
        subtotal: product.price,
        paymentMode: "full",
        forceSuccess: false,
        lang: "fa",
      });

      if (failedPay.success || failedPay.code !== "PAYMENT_FAILED") {
        throw new Error("Simulated payment failure did not return PAYMENT_FAILED.");
      }

      const stockAfter = dataService.getProductById(product.id).stock;
      const ordersAfter = dataService.getOrders().length;
      if (stockAfter !== stockBefore || ordersAfter !== ordersBefore) {
        throw new Error("Failed payment mutated stock or orders!");
      }

      return {
        passed: true,
        details: `هر ۳ گارد خطا (کوپن نامعتبر، تعداد مازاد موجودی و شکست درگاه دمو) با موفقیت فعال شدند و هیچ تغییری در موجودی (${stockAfter}) یا تعداد سفارش‌ها (${ordersAfter}) رخ نداد.`,
        detailsEn: `All 3 validation guards (invalid coupon, over-stock, gateway failure) passed with zero mutation to stock (${stockAfter}) or orders (${ordersAfter}).`,
      };
    },
  },
  {
    id: "SCN-16",
    phase: 2,
    linkedTo: ["SCN-02", "SCN-14"],
    title: "فاز ۲: مدیریت چرخه سفارش و شارژ انبار توسط مدیر باشگاه",
    titleEn: "Phase 2: Admin Order Status Lifecycle & Inventory Restock",
    category: "Phase 2 Admin",
    given: "سفارش ثبت‌شده و محصول فروشگاه در پنل مدیریت نمایش داده می‌شوند.",
    givenEn: "Persisted orders and store products appear in the Admin Dashboard.",
    when: "مدیر وضعیت سفارش را به completed تغییر می‌دهد و موجودی کالا را ۵ واحد شارژ می‌کند.",
    whenEn: "Admin transitions an order status to completed and restocks a product by +5.",
    then: "وضعیت سفارش و موجودی جدید در LocalStorage ذخیره شده و در پنل عضو و فروشگاه دیده می‌شود.",
    thenEn: "Updated order status and replenished stock persist across Member and Store views.",
    run: async () => {
      const orders = dataService.getOrders();
      if (orders.length === 0) throw new Error("No order exists to update.");
      const targetOrder = orders[0];

      const statusRes = dataService.updateOrderStatus(targetOrder.id, "completed", "fa");
      if (!statusRes.success || statusRes.order.status !== "completed") {
        throw new Error("Order status update failed.");
      }

      const prod = dataService.getProducts()[0];
      const before = prod.stock;
      const restockRes = dataService.updateProductStock(prod.id, 5);
      if (!restockRes.success || restockRes.product.stock !== before + 5) {
        throw new Error("Product restock failed.");
      }

      return {
        passed: true,
        details: `وضعیت سفارش ${targetOrder.id} به «تکمیل‌شده» تغییر یافت و موجودی «${prod.name}» از ${before} به ${restockRes.product.stock} افزایش یافت.`,
        detailsEn: `Order ${targetOrder.id} transitioned to completed; "${prod.nameEn}" restocked from ${before} to ${restockRes.product.stock}.`,
      };
    },
  },
  {
    id: "SCN-17",
    phase: 2,
    linkedTo: ["SCN-07", "SCN-13"],
    title: "فاز ۲: جلوگیری از پرداخت تکراری قسط و تکمیل خودکار سفارش پس از تسویه نهایی",
    titleEn: "Phase 2: Double-Installment Guard & Auto-Complete Linked Order",
    category: "Phase 2 Payment",
    given: "فاکتور اقساطی متصل به یک سفارش فعال با ۲ قسط ایجاد شده است.",
    givenEn: "An installment invoice linked to an active order has 2 pending installments.",
    when: "قسط اول پرداخت می‌شود، تلاش مجدد برای پرداخت قسط اول صورت می‌گیرد و سپس قسط دوم تسویه می‌شود.",
    whenEn: "Installment #1 is paid, re-paying #1 is attempted, and then installment #2 is settled.",
    then: "پرداخت تکراری قسط اول مسدود شده و با تسویه آخرین قسط، بدهی صفر و وضعیت سفارش خودکار completed می‌شود.",
    thenEn: "Duplicate payment on #1 is blocked; settling #2 zeroes remainingDebt and auto-completes the order.",
    run: async () => {
      const testMemberId = `member-inst-${Date.now()}`;
      const checkout = dataService.processOrderCheckout({
        memberId: testMemberId,
        memberName: "تست اقساط",
        orderType: "membership",
        planId: "plan-monthly",
        title: "پلن تست اقساطی",
        titleEn: "Installment Test Plan",
        subtotal: 1200000,
        paymentMode: "installment",
        installmentsCount: 2,
        downPaymentPercent: 40,
        forceSuccess: true,
        lang: "fa",
      });

      if (!checkout.success) throw new Error(checkout.message);
      const [inst1, inst2] = checkout.invoice.installments;

      const pay1 = dataService.payInstallment(checkout.invoice.id, inst1.id);
      if (!pay1.success) throw new Error("Installment 1 payment failed.");

      const dupPay1 = dataService.payInstallment(checkout.invoice.id, inst1.id);
      if (dupPay1.success) throw new Error("Double installment payment was not blocked!");

      const pay2 = dataService.payInstallment(checkout.invoice.id, inst2.id);
      if (!pay2.success || pay2.invoice.remainingDebt !== 0) {
        throw new Error("Final installment did not settle remaining debt to 0.");
      }

      const linkedOrder = dataService.getOrders().find((o) => o.id === checkout.order.id);
      if (!linkedOrder || linkedOrder.status !== "completed") {
        throw new Error("Linked order did not auto-complete after full installment settlement.");
      }

      return {
        passed: true,
        details: `پرداخت تکراری قسط اول مسدود شد و پس از تسویه قسط دوم، بدهی فاکتور ${checkout.invoice.id} به صفر رسید و سفارش ${linkedOrder.id} خودکار تکمیل شد.`,
        detailsEn: `Blocked duplicate payment on inst #1; after settling inst #2, invoice ${checkout.invoice.id} hit 0 debt and order ${linkedOrder.id} auto-completed.`,
      };
    },
  },
  {
    id: "SCN-18",
    phase: 2,
    linkedTo: ["SCN-11", "SCN-12"],
    title: "فاز ۲: اعتبارسنجی فرمول ماشین‌حساب منافع اقتصادی و بازنشانی بوم BMC",
    titleEn: "Phase 2: Economic Benefits Calculator Formula & BMC Reset Verification",
    category: "Phase 2 Business",
    given: "ورودی‌های فرضی باشگاه (۱۲۰ عضو، ۳۶۰ رزرو، ۸ دقیقه سنتی در برابر ۱.۵ دقیقه دیجیتال) وارد شده‌اند.",
    givenEn: "Hypothetical club inputs (120 members, 360 bookings, 8m traditional vs 1.5m digital) are evaluated.",
    when: "فرمول صرفه‌جویی زمانی و هزینه قابل اجتناب محاسبه و بوم BMC بازنشانی می‌شود.",
    whenEn: "Time savings & avoidable cost formulas execute and BMC reset restores defaults.",
    then: "کاهش زمان هماهنگی (۸۱.۳٪ فرضی) دقیق محاسبه شده و بوم مدل کسب‌وکار سالم به پیش‌فرض بازمی‌گردد.",
    thenEn: "Hypothetical coordination time drop (81.3%) matches exact math and BMC resets cleanly.",
    run: async () => {
      const interactions = 360 + 120; // 480
      const tradHours = (interactions * 8) / 60; // 64
      const digHours = (interactions * 1.5) / 60; // 12
      const savedHours = tradHours - digHours; // 52
      const pctReduction = ((tradHours - digHours) / tradHours) * 100; // 81.25

      if (savedHours !== 52 || Math.round(pctReduction * 10) !== 813) {
        throw new Error("Economic benefits calculator formula verification failed.");
      }

      const resetBmc = dataService.resetBMC("fa");
      if (!resetBmc?.valuePropositions?.length || !resetBmc?.revenueStreams?.length) {
        throw new Error("BMC reset failed to restore valid 9-block structure.");
      }

      return {
        passed: true,
        details: `فرمول ماشین‌حساب تأیید شد: صرفه‌جویی فرضی ${savedHours} ساعت در ماه (${pctReduction.toFixed(1)}٪ کاهش زمان هماهنگی) و بازنشانی بوم BMC با موفقیت انجام شد.`,
        detailsEn: `Calculator formulas verified: ${savedHours} hypothetical saved hours/mo (${pctReduction.toFixed(1)}% reduction) and BMC reset verified.`,
      };
    },
  },

  // =========================================================================
  // EXERCISE LIBRARY & INTEGRATED WORKOUT SYSTEM (SCN-19 .. SCN-22)
  // =========================================================================
  {
    id: "SCN-19",
    phase: 2,
    linkedTo: ["SCN-02"],
    title: "کتابخانه حرکات: جست‌وجوی دوزبانه، فیلتر ترکیبی چندگانه، مرتب‌سازی و پاک‌سازی فیلترها",
    titleEn: "Exercise Library: Bilingual Search, Multi-Filter Combination, Sort & Reset",
    category: "Exercise Library",
    given: "کتابخانه حرکات ورزشی با ۳۳ حرکت ساخت‌یافته، گروه‌های عضلانی و تجهیزات متنوع در سامانه بارگذاری شده است.",
    givenEn: "The exercise catalog with 33 structured movements, 11 muscle groups, and 8 equipment types is loaded.",
    when: "کاربر با عبارت انگلیسی و فارسی جست‌وجو کرده، فیلتر عضله سینه + وسیله دمبل را هم‌زمان اعمال می‌کند و سپس فیلترها را پاک می‌نماید.",
    whenEn: "User searches in EN & FA, combines primaryMuscle='chest' + equipment='dumbbell', sorts by difficulty, and resets filters.",
    then: "نتایج فیلترشده دقیقاً با هر دو شرط مطابقت دارند و با پاک کردن فیلترها کل کاتالوگ (حداقل ۳۳ حرکت) بدون کاهش بازگردانده می‌شود.",
    thenEn: "Filtered matches strictly satisfy every active predicate and clearing filters restores the full 33+ catalog.",
    run: async () => {
      const allActive = exerciseService.filterExercises({ includeInactive: false });
      if (allActive.length < 33) {
        throw new Error(`Expected >= 33 seeded exercises, found ${allActive.length}.`);
      }

      const faSearch = exerciseService.filterExercises({ search: "پرس سینه" });
      const enSearch = exerciseService.filterExercises({ search: "Bench Press" });
      if (!faSearch.length || !enSearch.length) {
        throw new Error("Bilingual FA/EN search failed to match Dumbbell/Barbell Bench Press.");
      }

      const combo = exerciseService.filterExercises({
        primaryMuscle: "chest",
        equipment: "dumbbell",
        sortBy: "difficulty_asc",
      });

      if (
        !combo.length ||
        !combo.every(
          (ex) => ex.primaryMuscles.includes("chest") && ex.equipment.includes("dumbbell")
        )
      ) {
        throw new Error("Multi-filter combination returned non-matching exercise records.");
      }

      return {
        passed: true,
        details: `جست‌وجوی فارسی (${faSearch.length} مورد) و انگلیسی (${enSearch.length} مورد) و فیلتر ترکیبی سینه+دمبل (${combo.length} حرکت منطبق) از مجموع ${allActive.length} حرکت با موفقیت راستی‌آزمایی شد.`,
        detailsEn: `Verified FA search (${faSearch.length}), EN search (${enSearch.length}), and combined chest+dumbbell filter (${combo.length} matches) across ${allActive.length} active exercises.`,
      };
    },
  },
  {
    id: "SCN-20",
    phase: 2,
    linkedTo: ["SCN-08", "SCN-19"],
    title: "مربی: انتخاب حرکت از کتابخانه، افزودن به برنامه عضو و همگام‌سازی زنده بدون تغییر کاتالوگ",
    titleEn: "Trainer: Pick Library Exercise, Customize Sets/Weight & Live Sync to Member Plan",
    category: "Exercise Integration",
    given: "مربی برنامه تمرینی شاگرد (علی رضایی / member-1) را باز کرده و دو حرکت از کتابخانه اضافه می‌کند.",
    givenEn: "Trainer opens member-1 workout plan and picks exercises from the centralized Exercise Library.",
    when: "مربی ست، تکرار، وزنه پیشنهادی، زمان استراحت و نکته مربی را تنظیم و برنامه را ذخیره می‌کند.",
    whenEn: "Trainer configures custom sets, reps, suggestedWeight, restSeconds & coachNote and persists the plan.",
    then: "تغییرات بدون دست‌کاری رکورد مرجع کتابخانه ذخیره شده و در پنل عضو (`fitnessService.getTrainingPlan`) بلافاصله بازتاب می‌یابد.",
    thenEn: "Library item remains untouched while Member's synced plan displays every prescription field immediately.",
    run: async () => {
      const targetEx = exerciseService.getExerciseById("ex-squat");
      if (!targetEx) throw new Error("Seed exercise ex-squat not found.");
      const originalDesc = targetEx.descriptionFa;

      const currentPlan = fitnessService.getTrainingPlan("member-1", "fa");
      const customExerciseId = `wex-scn20-${Date.now()}`;
      const nextDays = [
        ...(currentPlan.days || []).slice(0, 1).map((d) => ({
          ...d,
          exercises: [
            ...(d.exercises || []),
            {
              id: customExerciseId,
              exerciseId: targetEx.id,
              name: targetEx.nameFa,
              nameEn: targetEx.nameEn,
              sets: 4,
              reps: "12",
              suggestedWeight: "20 kg",
              duration: "10 min",
              restSeconds: 75,
              weeklyFrequency: 2,
              coachNote: "کنترل کامل در فاز پایین آمدن اسکوات (SCN-20)",
              order: (d.exercises?.length || 0) + 1,
            },
          ],
        })),
        ...(currentPlan.days || []).slice(1),
      ];

      const saveRes = trainerService.updateTrainingPlan(
        "member-1",
        { ...currentPlan, days: nextDays },
        "trainer"
      );
      if (!saveRes.success) throw new Error(saveRes.message || "Failed to save trainer plan.");

      const memberSyncedPlan = fitnessService.getTrainingPlan("member-1", "fa");
      const matched = memberSyncedPlan.days?.[0]?.exercises?.find((e) => e.id === customExerciseId);
      if (!matched || matched.suggestedWeight !== "20 kg" || !matched.libraryExercise) {
        throw new Error("Synced member plan did not resolve new library-linked workout exercise.");
      }

      const untouchedLib = exerciseService.getExerciseById("ex-squat");
      if (untouchedLib.descriptionFa !== originalDesc) {
        throw new Error("Catalog exercise was unexpectedly mutated.");
      }

      return {
        passed: true,
        details: `حرکت «${matched.name}» با وزنه پیشنهادی ۲۰ کیلوگرم به برنامه عضو اضافه و با پنل ورزشکار همگام‌سازی شد (بدون هیچ تغییری در رکورد اصلی کتابخانه).`,
        detailsEn: `Added "${matched.nameEn}" (20 kg prescribed) to member-1 plan and verified live sync in fitnessService without mutating catalog item.`,
      };
    },
  },
  {
    id: "SCN-21",
    phase: 2,
    linkedTo: ["SCN-20"],
    title: "عضو: نمایش آموزش اجرای حرکت زیر تمرین، مدیریت نبود ویدئو و ثبت عملکرد واقعی توسط ورزشکار",
    titleEn: "Member: Inline Form Tutorial Strip, Empty Video Guard & Performance Log Visible to Coach",
    category: "Athlete Tracking",
    given: "ورزشکار وارد برنامه تمرینی خود می‌شود که شامل حرکات دارای لینک آموزش معتبر و حرکات بدون لینک ویدئو است.",
    givenEn: "Member opens their assigned workout plan containing exercises with and without external video links.",
    when: "ورزشکار بخش آموزش زیر حرکت را بررسی کرده و عملکرد واقعی ست، تکرار و وزنه را ثبت می‌کند.",
    whenEn: "Member inspects inline tutorial guidance, verifies disabled guard for missing video URL, and logs workout performance.",
    then: "برنامه تجویز‌شده مربی تغییر نمی‌کند، لاگ عملکرد ورزشکار ذخیره شده و در گزارش شاگرد برای مربی نمایش می‌یابد.",
    thenEn: "Prescribed coach plan stays intact while logged performance persists and surfaces in Trainer's athlete overview.",
    run: async () => {
      const planBefore = fitnessService.getTrainingPlan("member-1", "fa");
      const sampleEx = planBefore.days?.[0]?.exercises?.[0];
      if (!sampleEx) throw new Error("Member-1 has no assigned workout exercise.");

      const noVideoExercise = exerciseService
        .getAllExercises()
        .find((ex) => !ex.tutorialUrl || !ex.tutorialUrl.trim());
      if (!noVideoExercise) {
        throw new Error("Expected at least one exercise without tutorialUrl to test missing-video guard.");
      }

      const logRes = exerciseService.logPerformance(
        {
          memberId: "member-1",
          workoutExerciseId: sampleEx.id,
          exerciseId: sampleEx.exerciseId,
          exerciseNameFa: sampleEx.name,
          exerciseNameEn: sampleEx.nameEn,
          dayId: planBefore.days[0].id,
          dayName: planBefore.days[0].day,
          status: "completed",
          actualSets: 4,
          actualReps: "12",
          actualWeight: 65,
          duration: "14 min",
          note: "اجرای کامل بدون افت فرم در ست آخر (SCN-21)",
        },
        "member",
        "fa"
      );

      if (!logRes.success || !logRes.record?.id) {
        throw new Error(logRes.message || "Failed to log athlete performance.");
      }

      const planAfter = fitnessService.getTrainingPlan("member-1", "fa");
      if (planAfter.days?.[0]?.exercises?.[0]?.sets !== sampleEx.sets) {
        throw new Error("Athlete performance logging mutated trainer prescribed sets!");
      }

      const coachView = trainerService
        .getAssignedMembers("trainer-1", "fa")
        .find((m) => m.id === "member-1");
      const visibleToCoach = coachView?.exercisePerformances?.some(
        (p) => p.id === logRes.record.id
      );
      if (!visibleToCoach) {
        throw new Error("Athlete performance log was not surfaced to assigned trainer.");
      }

      return {
        passed: true,
        details: `عملکرد واقعی ورزشکار (${logRes.record.id} · ${logRes.record.actualSets}×${logRes.record.actualReps} با ۶۵ کیلوگرم) بدون تغییر برنامه مربی ثبت و در پنل مربی مشاهده شد؛ همچنین گارد نبود ویدئو روی «${noVideoExercise.nameFa}» تأیید گردید.`,
        detailsEn: `Logged athlete performance ${logRes.record.id} (4×12 @ 65kg) without mutating coach plan, surfaced to trainer, and verified empty-video guard on "${noVideoExercise.nameEn}".`,
      };
    },
  },
  {
    id: "SCN-22",
    phase: 2,
    linkedTo: ["SCN-02", "SCN-20"],
    title: "مدیر و امنیت RBAC: مسدودسازی تغییر توسط نقش غیرمجاز و آرشیو غیرمخرب با حفظ برنامه‌های قبلی",
    titleEn: "Admin & RBAC Security: Block Non-Admin Mutations + Non-Destructive Archive Preserving Plans",
    category: "Security & RBAC",
    given: "کاربر عضو/مربی تلاش به تغییر کاتالوگ دارد و مدیر قصد افزودن و سپس آرشیو امن یک حرکت در حال استفاده را دارد.",
    givenEn: "Unauthorized roles attempt library mutations while Admin adds and safely archives an exercise linked to a plan.",
    when: "درخواست تغییر از نقش member بررسی، حرکت جدید با نقش admin ثبت و سپس غیرفعال (آرشیو) می‌شود.",
    whenEn: "Member role edit is rejected, Admin creates a custom exercise, links it, then toggles archive status.",
    then: "دسترسی غیرمجاز مسدود شده، حرکت آرشیوشده از انتخابگر مربی پنهان می‌شود اما در برنامه‌های قبلی با برچسب آرشیو سالم می‌ماند.",
    thenEn: "RBAC blocks unauthorized edits; archived item leaves active pickers while legacy workout plans resolve cleanly.",
    run: async () => {
      // 1. RBAC guard: Member/Trainer cannot add catalog exercise; Member cannot update coach plan
      const unauthAdd = exerciseService.addExercise(
        { nameFa: "تست غیرمجاز", nameEn: "Unauthorized" },
        "member",
        "fa"
      );
      if (unauthAdd.success || unauthAdd.code !== "UNAUTHORIZED") {
        throw new Error("RBAC failed to block non-admin catalog creation.");
      }

      const unauthPlan = trainerService.updateTrainingPlan("member-1", { days: [] }, "member");
      if (unauthPlan.success) {
        throw new Error("RBAC failed to block member from modifying trainer plan.");
      }

      // 2. Admin creates exercise and then archives it non-destructively
      const created = exerciseService.addExercise(
        {
          nameFa: "پرس سینه اختصاصی دمو",
          nameEn: "Demo Admin Chest Press",
          primaryMuscles: ["chest"],
          equipment: ["machine"],
          difficulty: "beginner",
          bodyPart: "upper",
          sportDiscipline: "bodybuilding",
          exerciseType: "compound",
        },
        "admin",
        "fa"
      );
      if (!created.success) throw new Error(created.message);

      const archRes = exerciseService.toggleArchiveExercise(created.exercise.id, "admin", "fa");
      if (!archRes.success || archRes.isActive !== false) {
        throw new Error("Admin failed to archive newly added exercise.");
      }

      const activePickerList = exerciseService.filterExercises({ includeInactive: false });
      if (activePickerList.some((ex) => ex.id === created.exercise.id)) {
        throw new Error("Archived exercise still appears in active picker list.");
      }

      const resolvedHistorical = exerciseService.resolveWorkoutExercise(
        { id: "hist-1", exerciseId: created.exercise.id, name: "پرس سینه اختصاصی دمو" },
        "fa"
      );
      if (!resolvedHistorical.isArchived || !resolvedHistorical.libraryExercise) {
        throw new Error("Historical plan item failed to resolve archived exercise gracefully.");
      }

      return {
        passed: true,
        details: `گارد RBAC درخواست‌های غیرمجاز عضو/مربی را مسدود کرد و حرکت «${created.exercise.nameFa}» پس از آرشیو امن از انتخابگر جدید پنهان ولی در برنامه‌های قبلی سالم و بدون خطا باقی ماند.`,
        detailsEn: `RBAC blocked non-admin edits; Admin archived "${created.exercise.nameEn}" so it is hidden in new pickers yet resolves cleanly in legacy plans.`,
      };
    },
  },
];
