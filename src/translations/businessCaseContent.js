export const businessCaseContent = {
  fa: {
    ctaScenarios: "اجرای زنده ۱۰+ سناریوی ارزیابی (Live Scenarios)",
    ctaBmc: "مشاهده و ویرایش بوم مدل کسب‌وکار (BMC)",
    tabsAriaLabel: "بخش‌های پرونده کسب‌وکار",
    tabs: [
      { id: "discovery", num: "۱", label: "کشف مسئله و بلوغ" },
      { id: "value", num: "۲", label: "ارزش‌آفرینی چندجانبه" },
      { id: "bmc", num: "۳", label: "بوم مدل کسب‌وکار (BMC)" },
      { id: "competitors", num: "۴", label: "تحلیل رقبا و تمایز" },
      { id: "personas", num: "۵", label: "پرسونا و سفر مشتری" },
      { id: "marketing", num: "۶", label: "بازاریابی و قیف AIDA" },
      { id: "economics", num: "۷", label: "مدل درآمد و ماشین‌حساب" },
      { id: "security", num: "۸", label: "امنیت و حریم خصوصی" },
      { id: "roadmap", num: "۹", label: "نقشه راه توسعه (Roadmap)" },
    ],
    sec1: {
      eyebrow: "بخش اول",
      title: "کشف مسئله، اصطکاک‌های بازار و اعتبارسنجی بلوغ ایده",
      subtitle:
        "تحلیل سیستماتیک چالش‌های واقعی ورزشکاران، مربیان و سالن‌های ورزشی بر مبنای متدولوژی اعتبارسنجی ایده و هشت پرسش بنیادین کارآفرینی.",
      problemCardTitle: "صورت‌بندی دقیق مسئله (Problem Formulation)",
      problemCardLead:
        "در اکوسیستم کنونی باشگاه‌های ایران، زنجیره تعامل بین «ورزشکار»، «مربی» و «مدیریت باشگاه» دچار گسستگی شدید اطلاعاتی است:",
      frictions: [
        {
          title: "عدم پیوستگی برنامه‌ها:",
          desc: "برنامه‌های تمرینی و غذایی اغلب روی کاغذ یا پیام‌رسان‌های پراکنده (تلگرام/واتساپ) ارسال می‌شوند و پس از مدتی گم شده یا فراموش می‌گردند.",
        },
        {
          title: "فقدان پایش کمّی:",
          desc: "ورزشکاران قادر به مشاهده روند تغییرات وزن، ابعاد عضلانی و درصد چربی خود به صورت نمودارهای پیوسته نیستند.",
        },
        {
          title: "اصطکاک نقدینگی و مالی:",
          desc: "هزینه‌های بالای اشتراک‌های سالانه مانع ورود ورزشکاران می‌شود و سیستم پرداخت اقساطی بدون کارمزد یا شفاف وجود ندارد.",
        },
        {
          title: "تداخل‌های زمانی در رزرو:",
          desc: "هماهنگی جلسات خصوصی مربی با تلفن و چت دستی انجام شده و منجر به هم‌پوشانی و نارضایتی می‌گردد.",
        },
      ],
      maturityCardTitle: "تفکیک فرضیه‌ها از شواهد واقعی (Hypothesis vs Evidence)",
      tableHeaders: [
        "موضوع",
        "فرضیه اولیه (Hypothesis)",
        "شواهد میدانی و ارزیابی (Evidence)",
        "وضعیت",
      ],
      hypotheses: [
        {
          topic: "پرداخت اقساطی",
          hypothesis: "کاربران از پلن اقساطی برای خرید اشتراک باشگاه استقبال می‌کنند.",
          evidence:
            "طبق آمار صنعت فین‌تک، سرویس‌های BNPL نرخ تبدیل سبد خرید را بین ۲۰ تا ۳۰ درصد افزایش می‌دهند.",
          status: "success",
          statusLabel: "اثبات‌شده",
        },
        {
          topic: "نیاز مربیان",
          hypothesis: "مربیان وقت کافی برای ثبت آنلاین برنامه‌ها دارند.",
          evidence:
            "مربیان نیاز به ابزار سریع (کمتر از ۳ دقیقه) دارند، وگرنه به کاغذ برمی‌گردند (رابط کاربری باید فوق‌سریع باشد).",
          status: "warning",
          statusLabel: "مشروط به سادگی UI",
        },
        {
          topic: "رزرو همزمان",
          hypothesis: "سیستم رزرو آنلاین مانع تداخل جلسات می‌شود.",
          evidence:
            "با الگوریتم Collision Prevention در سطح کلاینت/سرور، خطای رزرو تکراری به صفر می‌رسد.",
          status: "success",
          statusLabel: "پیاده‌سازی‌شده در فیت‌لند",
        },
      ],
      goldenTitle: "ارزیابی اعتبار ایده با هشت پرسش طلایی درس کارآفرینی",
      goldenQuestions: [
        {
          num: "۰۱",
          q: "۱. آیا مسئله واقعی و دردناک است؟",
          a: "بله، ریزش اعضای باشگاه به دلیل عدم مشاهده پیشرفت و نبود برنامه مدون به بیش از ۴۵٪ در ماه سوم می‌رسد.",
        },
        {
          num: "۰۲",
          q: "۲. مشتری حاضر به پرداخت پول برای حل آن است؟",
          a: "بله، ورزشکاران در حال حاضر مبالغ بالایی بابت مربی خصوصی و مکمل پرداخت می‌کنند؛ شفاف‌سازی این فرایند ارزش خرید دارد.",
        },
        {
          num: "۰۳",
          q: "۳. آیا بازار به اندازه کافی بزرگ و در حال رشد است؟",
          a: "بازار سلامت و تناسب اندام شهری ایران با بیش از ۲۰ هزار باشگاه فعال و گرایش شدید نسل Z به تندرستی در حال توسعه است.",
        },
        {
          num: "۰۴",
          q: "۴. آیا راهکار ما مزیت رقابتی پایدار (Unfair Advantage) دارد؟",
          a: "بله، یکپارچگی سه‌گانه ورزشکار + مربی + مدیریت به همراه مدل پرداخت اقساطی و پرونده تحلیلی بدن.",
        },
        {
          num: "۰۵",
          q: "۵. کانال‌های دستیابی به مشتری مقیاس‌پذیر هستند؟",
          a: "بله، مدل B2B2C از طریق ورود مستقیم باشگاه‌ها و مربیان، شاگردان آنان را با کمترین CAC به پلتفرم می‌آورد.",
        },
        {
          num: "۰۶",
          q: "۶. آیا مدل درآمدی تکرارشونده و شفاف است؟",
          a: "بله، ترکیب اشتراک‌های دوره‌ای (MRR)، کارمزد تراکنش کلاس‌ها و فروش تجهیزات.",
        },
        {
          num: "۰۷",
          q: "۷. موانع ورود رقبا و قابلیت دفاع چیست؟",
          a: "اثر شبکه‌ای مربی-شاگرد و دیتای انباشته‌شده اندازه‌گیری‌های چندساله کاربر که هزینه تعویض (Switching Cost) ایجاد می‌کند.",
        },
        {
          num: "۰۸",
          q: "۸. قابلیت اجرای تیم و تناسب راه‌حل چیست؟",
          a: "طراحی ماژولار React 19 با تایپوگرافی دوزبانه استاندارد، دسترسی مبتنی بر نقش و ذخیره‌سازی داده‌های ساخت‌یافته.",
        },
      ],
    },
    sec2: {
      eyebrow: "بخش دوم",
      title: "ارزش‌آفرینی چندجانبه برای ذی‌نفعان اکوسیستم",
      subtitle:
        "تفکیک دقیق ارزش‌های کاربردی، اقتصادی، مبادله‌ای و استراتژیک برای هر یک از بازیگران پلتفرم فیت‌لند.",
      stakeholders: [
        {
          id: "member",
          color: "orange",
          role: "ارزش برای ورزشکار (Member)",
          enRole: "Member",
          items: [
            {
              label: "ارزش کاربردی:",
              text: "مشاهده شفاف برنامه حرکات، فیلم تمرین، جدول وعده‌های غذایی و نمودار لاغری/حجم.",
            },
            {
              label: "ارزش اقتصادی:",
              text: "امکان پرداخت اقساطی شهریه بدون فشار نقدی و بهره، تخفیف در خرید مکمل و وسایل ورزشی.",
            },
            {
              label: "ارزش روانی و انگیزشی:",
              text: "عضویت در جامعه سالم، دریافت نشان‌های پیشرفت و احساس تعهد به برنامه.",
            },
          ],
        },
        {
          id: "trainer",
          color: "green",
          role: "ارزش برای مربی (Trainer)",
          enRole: "Trainer",
          items: [
            {
              label: "ارزش کاربردی:",
              text: "طراحی برنامه در کمتر از ۳ دقیقه با قالب‌های آماده و دسته‌بندی عضلانی استاندارد.",
            },
            {
              label: "ارزش اقتصادی:",
              text: "دریافت درآمد مستقیم از شاگردان بدون دغدغه پیگیری کارت‌به‌کارت و حسابداری.",
            },
            {
              label: "ارزش استراتژیک:",
              text: "برندسازی شخصی، سیستم امتیازدهی شفاف، انتخاب مربی برتر ماه و جذب شاگردان جدید.",
            },
          ],
        },
        {
          id: "admin",
          color: "blue",
          role: "ارزش برای باشگاه و مدیر (Gym Admin)",
          enRole: "Gym Admin",
          items: [
            {
              label: "ارزش مبادله‌ای:",
              text: "گزارش‌های مالی تجمیعی، رصد لحظه‌ای رزروها و ظرفیت باقیمانده سالن.",
            },
            {
              label: "ارزش اقتصادی:",
              text: "کاهش نرخ ریزش اعضا (Churn Rate) و افزایش جریان نقدی ماهانه قابل پیش‌بینی.",
            },
            {
              label: "ارزش حاکمیتی:",
              text: "مدیریت نقش‌ها، جلوگیری از تداخل سانس‌ها و انبارداری دقیق محصولات فیزیکی.",
            },
          ],
        },
      ],
    },
    sec3: {
      eyebrow: "بخش سوم",
      title: "بوم تعاملی مدل کسب‌وکار (Interactive Business Model Canvas)",
      subtitle:
        "بوم ۹ بخشی تعاملی؛ مدیر پروژه و داور محترم می‌توانند آیتم‌ها را ویرایش، حذف یا موارد جدید اضافه نمایند. تغییرات در دیتابیس لوکال پایدار می‌ماند.",
      resetBtn: "بازنشانی بوم اولیه",
      addBtn: "افزودن",
      addTitle: "افزودن مورد جدید",
      deleteTitle: "حذف این مورد",
      savedHint: "ذخیره خودکار در مرورگر",
      itemsCountSuffix: "مورد",
      blocks: {
        keyPartnerships: {
          num: "۰۸",
          title: "شرکای کلیدی",
          en: "Key Partnerships",
          placeholder: "عنوان شریک جدید...",
        },
        keyActivities: {
          num: "۰۷",
          title: "فعالیت‌های کلیدی",
          en: "Key Activities",
          placeholder: "فعالیت جدید...",
        },
        keyResources: {
          num: "۰۶",
          title: "منابع کلیدی",
          en: "Key Resources",
          placeholder: "منبع جدید...",
        },
        valuePropositions: {
          num: "۰۲",
          title: "ارزش‌های پیشنهادی",
          en: "Value Propositions",
          placeholder: "ارزش پیشنهادی جدید...",
        },
        customerRelationships: {
          num: "۰۴",
          title: "ارتباط با مشتریان",
          en: "Customer Relationships",
          placeholder: "نحوه ارتباط جدید...",
        },
        channels: {
          num: "۰۳",
          title: "کانال‌های توزیع",
          en: "Channels",
          placeholder: "کانال جدید...",
        },
        customerSegments: {
          num: "۰۱",
          title: "بخش‌های مشتریان",
          en: "Customer Segments",
          placeholder: "بخش مشتری جدید...",
        },
        costStructure: {
          num: "۰۹",
          title: "ساختار هزینه‌ها",
          en: "Cost Structure",
          placeholder: "سرفصل هزینه جدید...",
        },
        revenueStreams: {
          num: "۰۵",
          title: "جریان‌های درآمدی",
          en: "Revenue Streams",
          placeholder: "جریان درآمد جدید...",
        },
      },
    },
    sec4: {
      eyebrow: "بخش چهارم",
      title: "تحلیل رقبا و ماتریس تمایز استراتژیک FitLand",
      subtitle:
        "بررسی بی‌طرفانه و مبتنی بر واقعیت نزدیک‌ترین رقبای مستقیم ایرانی (جیموا و دمبل) و پلتفرم‌های مرجع بین‌المللی در مقایسه با فیت‌لند، شامل تحلیل کتابخانه حرکات آموزشی (بدون جعل قیمت، سهم بازار یا آمار؛ موارد نامشخص به عنوان «نیازمند تحقیق دقیق» درج شده‌اند).",
      headers: [
        "معیار مقایسه",
        "فیت‌لند (FitLand)",
        "جیموا (Gymoa)",
        "دمبل (Dambel)",
        "Trainerize / TrueCoach",
        "NTC / Hevy / MyFitnessPal",
        "هوم‌فیت و سیستم سنتی",
      ],
      rows: [
        {
          feature: "نوع راهکار و تمرکز اصلی",
          fitland: "پلتفرم یکپارچه وب/موبایل با ۳ نقش (عضو، مربی، باشگاه)",
          cells: [
            { text: "سامانه ایرانی مدیریت باشگاه، مربی، پروفایل ورزشکار و برنامه تمرینی" },
            { text: "پلتفرم جامع ایرانی باشگاه، مربی، ورزشکار، برنامه تمرین/تغذیه و ثبت روزانه" },
            { text: "پلتفرم بین‌المللی مربیگری آنلاین (Coach-Client)" },
            { text: "اپ‌های جهانی کتابخانه حرکت، ثبت تمرین و کالری" },
            { text: "پکیج ویدیویی خانگی (هوم‌فیت) / دفترچه و چت سنتی" },
          ],
        },
        {
          feature: "کتابخانه حرکات آموزشی (Exercise Library)",
          fitland: "در نقشه توسعه نزدیک (بانک دوزبانه حرکات با عضله هدف، فرم صحیح و اتصال مستقیم به برنامه مربی)",
          fitlandHighlight: true,
          cells: [
            { text: "ثبت و نمایش برنامه تمرینی (جزئیات کامل بانک حرکت نیازمند تحقیق)" },
            { text: "پشتیبانی از برنامه تمرینی دیجیتال و راهنمای تمرین" },
            { text: "دارد (بانک ویدیویی گسترده صرفاً انگلیسی)" },
            { text: "دارد (کتابخانه بسیار قوی ویدیویی/انیمیشنی انگلیسی)" },
            { text: "ویدیوهای پکیجی غیرقابل جست‌وجو / فاقد بانک حرکت" },
          ],
        },
        {
          feature: "ارزش پیشنهادی و مدل درآمدی",
          fitland: "یکپارچگی باشگاه + مربی + ورزشکار + فروشگاه؛ اشتراک، کمیسیون و فروش تجهیزات",
          cells: [
            { text: "دیجیتال‌سازی مدیریت باشگاه و پیگیری آنالیز بدنی؛ مدل اشتراکی/پنل باشگاهی" },
            { text: "ارتباط مربی-ورزشکار با پایش خواب/آب/تغذیه و تحلیل هوشمند؛ اشتراک/پلتفرم" },
            { text: "ابزار مدیریت شاگردان مربی؛ اشتراک ماهانه SaaS ارزی" },
            { text: "ثبت تمرین و آموزش استاندارد؛ Freemium / اشتراک ارزی" },
            { text: "فروش دوره‌های آماده / شهریه نقدی سنتی" },
          ],
        },
        {
          feature: "پرداخت اقساطی (BNPL)",
          fitland: "دارد (بدون کارمزد در ۲ تا ۶ قسط با جدول سررسید شفاف)",
          fitlandHighlight: true,
          cells: [
            { text: "نیازمند تحقیق دقیق", research: true },
            { text: "نیازمند تحقیق دقیق", research: true },
            { text: "ندارد (پرداخت دلاری/کارت بین‌المللی)" },
            { text: "ندارد (پرداخت ارزی)" },
            { text: "خرید نقدی / توافقی پرریسک با منشی" },
          ],
        },
        {
          feature: "رزرو آنلاین و جلوگیری از تداخل زمانی",
          fitland: "دارد (موتور ضدتداخل ساعت، سالن و مربی)",
          fitlandHighlight: true,
          cells: [
            { text: "مدیریت امور باشگاه و پرسنل (موتور ضدتداخل سانس نیازمند بررسی)" },
            { text: "مدیریت اعضا و باشگاه (جزئیات ضدتداخل سانس نیازمند بررسی)" },
            { text: "تقویم مربی دارد؛ فاقد مدیریت ظرفیت باشگاه حضوری" },
            { text: "ندارد (تمرکز بر تمرین فردی)" },
            { text: "ندارد (تداخل بسیار شایع در سانس‌های حضوری)" },
          ],
        },
        {
          feature: "داشبورد و نمودار پیشرفت سنجه‌ها",
          fitland: "نمودار زنده وزن، ابعاد عضلانی و آنالیز دوره‌ای",
          cells: [
            { text: "پروفایل اختصاصی ورزشکار و ارزیابی آنالیزهای بدنی" },
            { text: "ثبت روزانه خواب، آب، مکمل، تمرین و نمودار تحلیل پیشرفت" },
            { text: "نمودار حرفه‌ای پیشرفت و پیگیری عادت‌ها" },
            { text: "تحلیل دقیق حجم تمرین، رکوردها و کالری" },
            { text: "بسیار محدود یا فاقد نمودار" },
          ],
        },
        {
          feature: "فروشگاه متصل به برنامه",
          fitland: "دارد (پیشنهاد تجهیزات متناسب با برنامه تمرینی)",
          cells: [
            { text: "تمرکز اصلی بر مدیریت باشگاه (فروشگاه متصل نیازمند بررسی)" },
            { text: "تمرکز اصلی بر مربیگری و پایش روزانه" },
            { text: "موجود نیست" },
            { text: "فروشگاه برند (صرفاً در NTC خارج از ایران)" },
            { text: "فروش متفرقه / بوفه فیزیکی باشگاه" },
          ],
        },
        {
          feature: "پشتیبانی دوزبانه (فارسی RTL / انگلیسی LTR)",
          fitland: "کامل دوزبانه (فارسی RTL + انگلیسی LTR) و دو تم تاریک/روشن",
          fitlandHighlight: true,
          cells: [
            { text: "فارسی ویژه بازار ایران" },
            { text: "فارسی (نسخه وب و اندروید در بازار/مایکت)" },
            { text: "ندارد (فقط انگلیسی و محدودیت پرداخت ایران)" },
            { text: "ندارد (فقط انگلیسی و محدودیت تحریم/پرداخت)" },
            { text: "فارسی اما بدون ساختار نرم‌افزاری یکپارچه" },
          ],
        },
        {
          feature: "قیمت، سهم بازار و آمار مالی",
          fitland: "پروژه دانشگاهی و در فاز اعتبارسنجی",
          cells: [
            { text: "نیازمند تحقیق دقیق", research: true },
            { text: "نیازمند تحقیق دقیق", research: true },
            { text: "نیازمند تحقیق دقیق", research: true },
            { text: "نیازمند تحقیق دقیق", research: true },
            { text: "پراکنده و نیازمند تحقیق میدانی", research: true },
          ],
        },
      ],
      profilesTitle: "تحلیل عمیق رقبای مستقیم ایرانی (جیموا و دمبل) و پلتفرم‌های بین‌المللی",
      profilesSubtitle:
        "ارزیابی دقیق‌تر ۶ رقیب و جایگزین نزدیک به معماری سه‌جانبه فیت‌لند — با تمرکز بر هم‌پوشانی مدل باشگاه/مربی/ورزشکار و جایگاه کتابخانه حرکات آموزشی.",
      profileLabels: {
        valueProp: "ارزش پیشنهادی:",
        revenue: "مدل درآمدی:",
        library: "کتابخانه حرکات:",
        strengths: "نقاط قوت:",
        weaknesses: "نقاط ضعف:",
        fitlandEdge: "تمایز فیت‌لند:",
        marketData: "آمار و سهم بازار:",
      },
      profiles: [
        {
          name: "جیموا (Gymoa)",
          tag: "رقیب مستقیم ایرانی",
          tone: "orange",
          valueProp: "پلتفرم یکپارچه دیجیتال برای مدیریت باشگاه‌های بدنسازی، سازماندهی مربیان، پروفایل اختصاصی ورزشکاران، طراحی برنامه تمرینی و پیگیری آنالیز بدنی.",
          revenue: "مدل اشتراکی/پنل مدیریت برای باشگاه‌ها و مربیان (جزئیات تعرفه نیازمند تحقیق).",
          library: "طراحی برنامه بدنسازی اختصاصی؛ گستردگی کتابخانه آموزشی تعاملی نیازمند ارزیابی میدانی.",
          strengths: "پوشش مستقیم هر سه بازیگر (باشگاه، مربی و ورزشکار)، تمرکز بر آنالیز بدنی و بومی‌سازی کامل برای بازار ایران.",
          weaknesses: "نیاز به یکپارچگی عمیق‌تر در تجربه خرید اقساطی شهریه، فروشگاه تجهیزات متصل به برنامه و پشتیبانی دوزبانه RTL/LTR.",
          fitlandEdge: "ترکیب هسته سه‌نقشه با پرداخت اقساطی بدون بهره (جدول سررسید شفاف)، موتور ضدتداخل رزرو کلاس، فروشگاه متصل و کتابخانه حرکات آموزشی دوزبانه.",
          marketData: "نیازمند تحقیق دقیق",
        },
        {
          name: "دمبل (Dambel)",
          tag: "رقیب مستقیم ایرانی",
          tone: "green",
          valueProp: "اپلیکیشن و پلتفرم جامع ارتباط باشگاه‌ها، مربیان و ورزشکاران با برنامه تمرین و تغذیه دیجیتال، ثبت عملکرد روزانه (خواب، آب، وعده‌ها و مکمل) و تحلیل هوشمند.",
          revenue: "مدل پلتفرمی و اشتراکی برای ورزشکاران، مربیان و باشگاه‌ها (تعرفه دقیق نیازمند تحقیق).",
          library: "ارائه برنامه تمرینی دیجیتال و پایش تمرینات؛ تمرکز ویژه روی ثبت عملکرد روزانه و تحلیل هوشمند.",
          strengths: "پوشش گسترده سبک زندگی ورزشکار (خواب، آب، مکمل، تغذیه و تمرین)، انتشار روی وب و مارکت‌های اندرویدی (بازار/مایکت) و نمودار پیشرفت.",
          weaknesses: "عدم تمرکز بر فروشگاه تجهیزات متصل به برنامه، پرداخت اقساطی شهریه (BNPL) و تجربه دوزبانه استاندارد.",
          fitlandEdge: "تمرکز بر حذف اصطکاک مالی (اقساط شفاف)، موتور ضدتداخل رزرواسیون حضوری، فروشگاه متصل به تمرین و کتابخانه حرکات آموزشی ساختارمند.",
          marketData: "نیازمند تحقیق دقیق",
        },
        {
          name: "Trainerize / TrueCoach",
          tag: "مرجع جهانی مربیگری",
          tone: "blue",
          valueProp: "پلتفرم تخصصی مربیان برای طراحی سریع برنامه تمرینی، پیگیری عادت‌ها و مدیریت شاگردان.",
          revenue: "اشتراک ماهانه B2B SaaS بر اساس تعداد شاگردان فعال مربی.",
          library: "دارای کتابخانه ویدیویی گسترده حرکات با امکان اتصال مستقیم به برنامه (صرفاً انگلیسی).",
          strengths: "معماری حرفه‌ای مربی-شاگرد، گزارش‌گیری دقیق پیشرفت و سرعت بالا در طراحی برنامه.",
          weaknesses: "عدم پشتیبانی از فارسی RTL، پرداخت دلاری غیرقابل دسترس در ایران، نبود مدیریت باشگاه محلی و فروشگاه ریالی.",
          fitlandEdge: "الهام از استاندارد جهانی مربی-شاگرد اما کاملاً بومی‌سازی‌شده (دوزبانه RTL/LTR)، پرداخت اقساطی ریالی و یکپارچه با باشگاه و فروشگاه.",
          marketData: "نیازمند تحقیق دقیق",
        },
        {
          name: "Nike Training Club / Hevy / MyFitnessPal",
          tag: "مرجع جهانی کتابخانه حرکات",
          tone: "purple",
          valueProp: "بانک استاندارد و باکیفیت حرکات ورزشی (ویدیویی/انیمیشنی)، ثبت ست‌ها و تحلیل رکوردهای تمرینی.",
          revenue: "Freemium، اشتراک پرمیوم ارزی و اکوسیستم برند.",
          library: "از بهترین کتابخانه‌های آموزشی حرکات جهان با تفکیک عضلات هدف و فرم اجرا.",
          strengths: "کیفیت آموزشی بسیار بالا، دسته‌بندی دقیق عضلانی و ثبت سریع وزنه‌ها و رکوردها.",
          weaknesses: "مربی انسانی محلی ندارد، با باشگاه‌های ایران یکپارچه نیست، زبان فارسی ندارد و با محدودیت تحریم/پرداخت مواجه است.",
          fitlandEdge: "ارائه تجربه مشابه کتابخانه حرکات آموزشی به زبان فارسی و انگلیسی، متصل به مربی واقعی و باشگاه‌های داخل کشور.",
          marketData: "نیازمند تحقیق دقیق",
        },
        {
          name: "هوم‌فیت (HomeFit)",
          tag: "جایگزین تمرین در منزل",
          tone: "orange",
          valueProp: "ارائه پکیج‌ها و دوره‌های ویدیویی آماده برای ورزش در خانه بدون نیاز به باشگاه.",
          revenue: "فروش نقدی دوره‌های ویدیویی و برخی لوازم جانبی.",
          library: "محدود به ویدیوهای از پیش ضبط‌شده داخل دوره‌ها (فاقد بانک حرکت تعاملی قابل فیلتر).",
          strengths: "دسترسی آسان برای افراد مبتدی و تمرین در منزل با هزینه اولیه پایین.",
          weaknesses: "عدم انعطاف برنامه با شرایط بدنی هر فرد، نبود پایش کمّی پیشرفته و عدم ارتباط زنده با مربی.",
          fitlandEdge: "شخصی‌سازی کامل برنامه توسط مربی، پایش نموداری پیشرفت بدن و قابلیت استفاده هم در باشگاه و هم در منزل.",
          marketData: "نیازمند تحقیق دقیق",
        },
        {
          name: "سیستم سنتی باشگاه‌ها (دفترچه و پیام‌رسان)",
          tag: "جایگزین غالب فعلی",
          tone: "slate",
          valueProp: "ارتباط مستقیم حضوری با مربی و مدیریت پذیرش از طریق دفترچه، اکسل و تلگرام/واتساپ.",
          revenue: "شهریه نقدی ماهانه و فروش بوفه فیزیکی باشگاه.",
          library: "ندارد؛ آموزش حرکت صرفاً شفاهی یا با ارسال لینک‌های پراکنده انجام می‌شود.",
          strengths: "آشنایی مربیان سنتی بدون نیاز به یادگیری ابزار جدید و ارتباط رو‌در‌رو.",
          weaknesses: "گم شدن برنامه‌ها، تداخل مکرر سانس‌ها، نبود تاریخچه پیشرفت، فشار مالی پرداخت یکجا و حسابداری دستی پرخطا.",
          fitlandEdge: "دیجیتال‌سازی بی‌اصطکاک همین فرایند با سرعت طراحی برنامه زیر ۳ دقیقه، ضدتداخل خودکار و شفافیت کامل مالی.",
          marketData: "پراکنده و غیرمتمرکز (نیازمند تحقیق میدانی)",
        },
      ],
      exerciseLibraryCallout: {
        badge: "مزیت راهبردی در حال افزودن",
        title: "چرا افزودن «کتابخانه حرکات آموزشی (Exercise Library)» نقطه عطف تمایز FitLand است؟",
        desc: "رقبای مستقیم ایرانی مانند جیموا (Gymoa) و دمبل (Dambel) بر مدیریت باشگاه و پیگیری روزانه تمرکز دارند و اپ‌های جهانی مثل Trainerize و Hevy/NTC به خاطر بانک استاندارد حرکات محبوب‌اند. با افزودن کتابخانه حرکات آموزشی دوزبانه به فیت‌لند، ورزشکار به راهنمای فرم صحیح، عضله هدف، سطح دشواری و خطاهای رایج دسترسی دارد و مربی حرکات را مستقیم از کتابخانه به برنامه شاگرد سنجاق می‌کند.",
        highlights: [
          "دسته‌بندی علمی بر اساس گروه عضلانی، سطح دشواری (مبتدی تا حرفه‌ای) و تجهیزات مورد نیاز",
          "نمایش راهنمای گام‌به‌گام اجرای صحیح، نکات تنفسی و هشدار خطاهای رایج برای کاهش آسیب ورزشی",
          "اتصال مستقیم به ویرایشگر برنامه مربی (انتخاب حرکت زیر ۳ دقیقه) و پیشنهاد تجهیزات مرتبط در فروشگاه فیت‌لند",
        ],
      },
    },
    sec5: {
      eyebrow: "بخش پنجم",
      title: "پرسوناها و نقشه جامع سفر مشتری (Customer Journey Map)",
      subtitle:
        "مدل‌سازی روان‌شناختی و رفتاری دو بازیگر اصلی (ورزشکار عضو و مربی تخصصی) به همراه ۵ گام سفر کاربر از آگاهی تا تمدید.",
      labels: {
        goals: "اهداف و انگیزه‌ها:",
        pains: "مشکلات و ناکامی‌ها (Pain Points):",
        digital: "رفتار دیجیتال:",
      },
      personas: [
        {
          initial: "ع",
          avatarTone: "orange",
          name: "علی رضایی (ورزشکار هدف)",
          role: "مهندس نرم‌افزار، ۲۶ ساله، یزد",
          goals:
            "کاهش ۸ کیلوگرم چربی شکمی، اصلاح قوز پشت ناشی از کار پشت کامپیوتر، افزایش انرژی روزانه.",
          pains:
            "فراموش کردن حرکات تمرینی، بی‌نظمی در ثبت وزن، بالا بودن شهریه سالانه به صورت یکجا.",
          digital:
            "روزانه بیش از ۴ ساعت آنلاین، ترجیح وب‌سایت‌های سریع بدون اتلاف وقت، استفاده از ابزارهای آنلاین محاسبه BMI.",
        },
        {
          initial: "س",
          avatarTone: "blue",
          name: "سارا محمدی (مربی تخصصی)",
          role: "مربی رسمی فیتنس، ۳۱ ساله، تهران",
          goals:
            "مدیریت همزمان ۳۰ شاگرد بدون خطای تداخل سانس، افزایش درآمد از طریق کلاس‌های گروهی و شناخته شدن به عنوان مربی برتر.",
          pains:
            "ارسال پیام‌های تکراری در تلگرام، فراموشی اعضا در پرداخت به موقع شهریه، عدم دسترسی به تاریخچه تمرین شاگرد.",
          digital:
            "فعال در اینستاگرام با ۱۲ هزار دنبال‌کننده، نیازمند پنلی که روی تبلت و موبایل سریع باز شود.",
        },
      ],
      journeyTitle: "نقشه سفر مشتری ۵ مرحله‌ای (Customer Journey Map)",
      journeyLabels: {
        action: "اقدام کاربر:",
        feeling: "احساس و نگرش:",
        touchpoint: "نقاط تماس (Touchpoints):",
      },
      journeySteps: [
        {
          step: "۱. آگاهی (Awareness)",
          action: "مشاهده پست اینستاگرام یا محاسبه رایگان BMI در سایت",
          feeling: "کنجکاوی و احساس نیاز به تغییر",
          touchpoint: "لندینگ پیج، ماشین‌حساب آنلاین، شبکه‌های اجتماعی",
        },
        {
          step: "۲. بررسی (Consideration)",
          action:
            "مقایسه پلن‌های عضویت، خواندن رزومه مربیان و دیدن داستان‌های موفقیت",
          feeling: "سنجش ارزش در برابر هزینه و اطمینان از تخصص مربیان",
          touchpoint: "صفحه /plans، صفحه /trainers، نظرات اعضا",
        },
        {
          step: "۳. خرید (Purchase)",
          action: "انتخاب پلن طلایی، انتخاب مدل اقساطی و پرداخت پیش‌پرداخت",
          feeling: "رضایت از عدم پرداخت یکجای مبلغ بالا و سهولت فرایند",
          touchpoint: "درگاه پرداخت آزمایشی اقساطی، پیامک/نوتیفیکیشن تایید",
        },
        {
          step: "۴. استفاده (Usage)",
          action: "دریافت برنامه از مربی، ثبت جلسات در تقویم و ثبت هفتگی وزن",
          feeling: "انگیزه بالا و احساس همراهی مربی در طول هفته",
          touchpoint: "داشبورد عضو، جدول تمرین، نمودار تغییرات وزن",
        },
        {
          step: "۵. تمدید و وفاداری (Retention)",
          action: "مشاهده کاهش وزن روی نمودار، پرداخت قسط بعدی و تمدید اشتراک",
          feeling: "دستیابی به نتیجه ملموس و معرفی پلتفرم به دوستان",
          touchpoint: "گزارش تحلیلی ماهانه، دریافت نشان عضو متعهد",
        },
      ],
    },
    sec6: {
      eyebrow: "بخش ششم",
      title: "استراتژی بازاریابی دیجیتال و قیف فروش AIDA",
      subtitle:
        "برنامه‌ریزی جذب، تبدیل، فعال‌سازی و نگه‌داشت کاربران از طریق آمیخته بازاریابی درون‌گرا (Inbound) و همکاری با باشگاه‌های فیزیکی.",
      stages: [
        {
          letter: "A",
          tone: "attention",
          title: "جلب توجه (Attention)",
          sub: "ایجاد آگاهی اولیه در مخاطب هدف",
          items: [
            "سئو ارگانیک برای عبارات پرتکرار: «محاسبه BMI»، «برنامه بدنسازی آنلاین»، «رژیم عضله‌سازی».",
            "ویدیوهای کوتاه اصلاح حرکات تمرینی در ریلز اینستاگرام توسط مربیان رسمی فیت‌لند.",
            "بنرهای همکاری مشترک در ورودی باشگاه‌های فیزیکی منتخب.",
          ],
        },
        {
          letter: "I",
          tone: "interest",
          title: "ایجاد علاقه (Interest)",
          sub: "نمایش تفاوت رویکرد فیت‌لند با روش‌های سنتی",
          items: [
            "ماشین‌حساب تعاملی آنلاین که کالری روزانه و شاخص توده بدنی را در ۳ ثانیه نشان می‌دهد.",
            "داستان‌های واقعی همراه با اعداد ملموس (مثلاً کاهش ۱۲ کیلوگرم در ۴ ماه با نمودار اثبات‌شده).",
            "امکان مشاهده رزومه، ویدیو و مدارک مربیان قبل از ثبت‌نام.",
          ],
        },
        {
          letter: "D",
          tone: "desire",
          title: "ایجاد تمایل و قصد خرید (Desire)",
          sub: "حذف موانع تصمیم‌گیری و ترس از ضرر",
          items: [
            "امکان پرداخت اقساطی بدون بهره برای از بین بردن تردید مالی در لحظه ثبت‌نام.",
            "تضمین عدم تداخل سانس‌ها و پاسخگویی مربی در کمتر از ۲۴ ساعت.",
            "ارائه ۳ روز آزمایش رایگان یا ضمانت بازگشت وجه در صورت عدم رضایت.",
          ],
        },
        {
          letter: "A",
          tone: "action",
          title: "اقدام به خرید و عضویت (Action)",
          sub: "فرایند ثبت‌نام فوق‌سریع و روان",
          items: [
            "ثبت‌نام تک‌مرحله‌ای با فقط ۳ فیلد (نام، ایمیل، رمز).",
            "درگاه پرداخت آسان همراه با فاکتور رسمی و جدول شفاف اقساط.",
            "آنبردینگ فوری و هدایت مستقیم به ثبت اولین سنجه و انتخاب مربی.",
          ],
        },
      ],
    },
    sec7: {
      eyebrow: "بخش هفتم",
      title: "مدل درآمدی و ماشین‌حساب پویای سنجه‌های اقتصادی (Unit Economics)",
      subtitle:
        "محاسبه زنده شاخص‌های CAC, LTV, Churn, ARPU و نسبت سلامت رشد کسب‌وکار بر مبنای فرضیات قابل تنظیم.",
      controlsTitle: "متغیرهای ورودی مدل مالی (Assumptions)",
      controlsSub:
        "با تغییر اسلایدرهای زیر، شاخص‌های LTV، درآمد تکرارشونده و دوره بازگشت سرمایه در لحظه بازتعریف می‌شوند:",
      sliders: {
        users: "تعداد کاربران فعال پلتفرم:",
        usersUnit: "نفر",
        subPrice: "میانگین شهریه ماهانه اشتراک:",
        churn: "نرخ ریزش ماهانه (Monthly Churn Rate):",
        churnHelp: "درصد اعضایی که در هر ماه تمدید نمی‌کنند.",
        cac: "هزینه جذب هر مشتری (CAC):",
      },
      resultsTitle: "خروجی تحلیلی و شاخص‌های کلیدی سلامت پلتفرم",
      metrics: {
        arpu: "متوسط درآمد ماهانه هر کاربر (ARPU)",
        arpuSub: "فرمول: درآمد اشتراک + سهم کارمزد کلاس‌ها",
        lifespan: "طول عمر وفاداری کاربر (Customer Lifespan)",
        lifespanSub: "فرمول: 1 / Churn Rate",
        monthsUnit: "ماه",
        ltv: "ارزش طول عمر مشتری (LTV)",
        ltvSub: "فرمول: ARPU × Lifespan",
        ratio: "نسبت LTV به CAC (شاخص بقای کسب‌وکار)",
        ratioSub: "آستانه استاندارد: حداقل ۳.۰ برابر",
      },
      banner: {
        mrr: "درآمد ناخالص ماهانه (MRR پیش‌بینی):",
        arr: "درآمد سالانه معادل (ARR Run-Rate):",
        payback: "دوره بازگشت هزینه جذب (Payback):",
      },
      conclusionTitle: "نتیجه‌گیری دانشگاهی:",
      conclusionBody: (ratio) =>
        `نسبت LTV/CAC فعلی معادل ${ratio} برابر هزینه جذب است که نشان‌دهنده حاشیه امنیت اقتصادی بالا و توانایی مقیاس‌پذیری پایدار فیت‌لند می‌باشد.`,
    },
    sec8: {
      eyebrow: "بخش هشتم",
      title: "امنیت، حریم خصوصی و معماری تفکیک دسترسی (RBAC)",
      subtitle:
        "شفافیت ساختاری، حفاظت از حریم شخصی تصاویر و سنجه‌های بدنی، و مستندسازی صریح محدودیت‌های محیط لوکال/دمو.",
      rbacTitle: "مدیریت دسترسی مبتنی بر نقش (Role-Based Access Control)",
      rbacItems: [
        {
          role: "عضو (Member):",
          desc: "دسترسی منحصراً به برنامه‌ها، پرداخت‌ها، کلاس‌های رزروشده و رکوردهای اندازه‌گیری شخصی خود؛ عدم دسترسی به داده‌های سایر اعضا.",
        },
        {
          role: "مربی (Trainer):",
          desc: "دسترسی به شاگردان اختصاص‌یافته، ویرایش برنامه تمرینی/تغذیه آنان و تقویم سانس‌ها؛ عدم دسترسی به گزارش‌های مالی کل یا اعضای سایر مربیان.",
        },
        {
          role: "مدیر کل (Admin):",
          desc: "دسترسی به فهرست کلیه کاربران، تغییر نقش‌ها، مدیریت موجودی فروشگاه و گزارش درآمد تجمیعی.",
        },
      ],
      disclosureTitle: "شفافیت محیط آزمایشی (Demo Disclosure)",
      disclosureHeading: "بیانیه صریح ارزیابی دانشگاهی:",
      disclosureBody:
        "احراز هویت و نگهداری سشن‌های فعلی جهت سهولت ارائه بر بستر LocalStorage پیاده‌سازی شده است. در نسخه عملیاتی تجاری (Production)، این لایه با احراز هویت مبتنی بر توکن‌های امن JWT و کوکی‌های HttpOnly در بستر سرور بک‌اند ایمن جایگزین خواهد شد. کلیه پرداخت‌ها آزمایشی بوده و هیچ تراکنش بانکی واقعی انجام نمی‌شود.",
    },
    sec9: {
      eyebrow: "بخش نهم",
      title: "نقشه راه استراتژیک محصول (Product Strategic Roadmap)",
      subtitle:
        "برنامه فازبندی‌شده از فاز آزمایشی دانشگاهی (MVP) تا تجاری‌سازی سراسری و یکپارچه‌سازی سخت‌افزارهای سلامت.",
      phases: [
        {
          phase: "فاز ۱: نسخه اولیه (MVP) — وضعیت کنونی",
          status: "تکمیل شده ✓",
          statusClass: "completed",
          items: [
            "پیاده‌سازی هسته سه‌نقشه (عضو، مربی، مدیر)",
            "سیستم رزرو آنلاین با موتور پیشگیری از تداخل زمانی",
            "ماشین‌حساب هوشمند BMI و محاسبه‌گر اقتصاد پلتفرم",
            "پشتیبانی کامل دوزبانه (فارسی RTL / انگلیسی LTR) و دو تم تاریک و روشن",
            "سیستم پرداخت اقساطی آزمایشی با جدول سررسید",
          ],
        },
        {
          phase: "فاز ۲: اعتبارسنجی میدانی و پایلوت باشگاهی (Q1 2027)",
          status: "در حال اقدام",
          statusClass: "in-progress",
          items: [
            "استقرار نسخه پایلوت در ۳ باشگاه منتخب شهر یزد",
            "اتصال به درگاه بانکی شاپرک و درگاه اقساطی اسنپ‌پی / دیجی‌پی",
            "پیاده‌سازی چت مستقیم درون‌برنامه‌ای بین مربی و شاگرد با WebSocket",
            "تست کاربری میدانی با ۱۰۰ ورزشکار و ثبت بازخوردهای UX",
          ],
        },
        {
          phase: "فاز ۳: هوش مصنوعی و تحلیل خودکار تصویر (Q3 2027)",
          status: "برنامه‌ریزی‌شده",
          statusClass: "planned",
          items: [
            "تحلیل تصویر فرم حرکات با استفاده از مدل‌های بینایی ماشین برای اصلاح اسکات و ددلیفت",
            "پیشنهاد هوشمند جایگزینی مواد غذایی متناسب با کالری باقی‌مانده روز",
            "اتصال به ساعت‌های هوشمند (Apple Health / Google Fit) جهت استخراج خودکار ضربان و کالری",
          ],
        },
        {
          phase: "فاز ۴: مقیاس‌پذیری کشوری و B2B باشگاه‌ها (2028)",
          status: "چشم‌انداز بلندمدت",
          statusClass: "future",
          items: [
            "سامانه مدیریت جامع منابع باشگاه (Gym ERP) شامل گیت ورود و کنترل تردد با QR",
            "مارکت‌پلیس سراسری مربیان آنلاین با رتبه‌بندی کشوری",
            "فرانچایزینگ نرم‌افزاری برای برندهای زنجیره‌ای تناسب اندام",
          ],
        },
      ],
    },
  },

  en: {
    ctaScenarios: "Run 10+ Live Evaluation Scenarios",
    ctaBmc: "Explore & Edit Business Model Canvas (BMC)",
    tabsAriaLabel: "Business Case Sections",
    tabs: [
      { id: "discovery", num: "1", label: "Problem Discovery & Maturity" },
      { id: "value", num: "2", label: "Multi-Sided Value Creation" },
      { id: "bmc", num: "3", label: "Business Model Canvas (BMC)" },
      { id: "competitors", num: "4", label: "Competitor Analysis" },
      { id: "personas", num: "5", label: "Personas & Journey" },
      { id: "marketing", num: "6", label: "Marketing & AIDA Funnel" },
      { id: "economics", num: "7", label: "Revenue & Unit Economics" },
      { id: "security", num: "8", label: "Security & Privacy" },
      { id: "roadmap", num: "9", label: "Product Roadmap" },
    ],
    sec1: {
      eyebrow: "Section 01",
      title: "Problem Discovery, Market Frictions & Idea Maturity Validation",
      subtitle:
        "Systematic analysis of real challenges facing athletes, coaches, and fitness clubs based on idea validation methodology and the 8 foundational entrepreneurship questions.",
      problemCardTitle: "Problem Formulation",
      problemCardLead:
        "In Iran's current fitness club ecosystem, the interaction chain between the Athlete, Coach, and Gym Management suffers from severe information fragmentation:",
      frictions: [
        {
          title: "Lack of Plan Continuity:",
          desc: "Workout and nutrition plans are frequently shared on paper or scattered messengers (Telegram/WhatsApp) and quickly get lost or forgotten.",
        },
        {
          title: "Absence of Quantitative Tracking:",
          desc: "Athletes cannot view trends in their body weight, muscle dimensions, and body fat percentage as continuous progress charts.",
        },
        {
          title: "Cashflow & Financial Friction:",
          desc: "High upfront annual membership fees deter athletes, and there is no transparent, zero-interest installment payment system.",
        },
        {
          title: "Booking Time Collisions:",
          desc: "Private coaching sessions are coordinated manually via phone calls and chat, leading to double-bookings and dissatisfaction.",
        },
      ],
      maturityCardTitle: "Hypothesis vs. Evidence Matrix",
      tableHeaders: [
        "Topic",
        "Initial Hypothesis",
        "Field Evidence & Evaluation",
        "Status",
      ],
      hypotheses: [
        {
          topic: "Installment Payments",
          hypothesis: "Users welcome installment plans when purchasing gym memberships.",
          evidence:
            "According to FinTech industry data, BNPL services increase checkout conversion rates by 20% to 30%.",
          status: "success",
          statusLabel: "Proven",
        },
        {
          topic: "Coach Workflow",
          hypothesis: "Coaches have enough time to log plans online.",
          evidence:
            "Coaches need ultra-fast tools (< 3 minutes), otherwise they revert to paper (the UI must be frictionless).",
          status: "warning",
          statusLabel: "Conditional on UI Speed",
        },
        {
          topic: "Concurrent Booking",
          hypothesis: "Online booking prevents session time overlaps.",
          evidence:
            "Using client/server-level Collision Prevention algorithms, duplicate booking errors drop to zero.",
          status: "success",
          statusLabel: "Implemented in FitLand",
        },
      ],
      goldenTitle: "Idea Validation via the 8 Golden Entrepreneurship Questions",
      goldenQuestions: [
        {
          num: "01",
          q: "1. Is the problem real and painful?",
          a: "Yes. Member churn due to invisible progress and lack of structured plans exceeds 45% by the third month.",
        },
        {
          num: "02",
          q: "2. Are customers willing to pay to solve it?",
          a: "Yes. Athletes already spend heavily on private coaches and supplements; making this process transparent delivers clear buying value.",
        },
        {
          num: "03",
          q: "3. Is the market large enough and growing?",
          a: "Iran's urban health and fitness market is rapidly expanding, with over 20,000 active gyms and strong Gen-Z wellness adoption.",
        },
        {
          num: "04",
          q: "4. Does our solution hold an Unfair Advantage?",
          a: "Yes — tri-sided integration (Athlete + Coach + Management) combined with installment payments and an analytical body profile.",
        },
        {
          num: "05",
          q: "5. Are customer acquisition channels scalable?",
          a: "Yes. A B2B2C model onboarding gyms and trainers directly brings their athletes onto the platform at minimal CAC.",
        },
        {
          num: "06",
          q: "6. Is the revenue model recurring and transparent?",
          a: "Yes — combining recurring subscriptions (MRR), class booking commissions, and fitness equipment e-commerce.",
        },
        {
          num: "07",
          q: "7. What are the barriers to entry and defensibility?",
          a: "Coach-athlete network effects and multi-year accumulated body measurement data creating strong Switching Costs.",
        },
        {
          num: "08",
          q: "8. What is the team execution capability and solution fit?",
          a: "Modular React 19 architecture with standard bilingual typography, role-based access control, and structured persistence.",
        },
      ],
    },
    sec2: {
      eyebrow: "Section 02",
      title: "Multi-Sided Value Creation for Ecosystem Stakeholders",
      subtitle:
        "Precise breakdown of functional, economic, transactional, and strategic value delivered to each player in the FitLand platform.",
      stakeholders: [
        {
          id: "member",
          color: "orange",
          role: "Value for Athlete (Member)",
          enRole: "Member",
          items: [
            {
              label: "Functional Value:",
              text: "Clear access to exercise routines, demo videos, meal schedules, and fat-loss/hypertrophy progress charts.",
            },
            {
              label: "Economic Value:",
              text: "Zero-interest installment tuition payments without cashflow pressure, plus discounts on supplements and fitness gear.",
            },
            {
              label: "Psychological & Motivational Value:",
              text: "Belonging to a healthy community, earning progress badges, and staying accountable to the program.",
            },
          ],
        },
        {
          id: "trainer",
          color: "green",
          role: "Value for Coach (Trainer)",
          enRole: "Trainer",
          items: [
            {
              label: "Functional Value:",
              text: "Design full workout plans in under 3 minutes using ready templates and standard muscle-group categorization.",
            },
            {
              label: "Economic Value:",
              text: "Direct payouts from athletes without chasing manual bank transfers or doing spreadsheet accounting.",
            },
            {
              label: "Strategic Value:",
              text: "Personal branding, transparent review ratings, Coach-of-the-Month recognition, and organic client acquisition.",
            },
          ],
        },
        {
          id: "admin",
          color: "blue",
          role: "Value for Club & Admin (Gym Admin)",
          enRole: "Gym Admin",
          items: [
            {
              label: "Transactional Value:",
              text: "Consolidated financial reports, real-time reservation tracking, and live studio capacity monitoring.",
            },
            {
              label: "Economic Value:",
              text: "Lower member Churn Rate and predictable, recurring monthly cash flow.",
            },
            {
              label: "Governance Value:",
              text: "Role-based access control, zero session overlap conflicts, and accurate physical store inventory management.",
            },
          ],
        },
      ],
    },
    sec3: {
      eyebrow: "Section 03",
      title: "Interactive Business Model Canvas (BMC)",
      subtitle:
        "Interactive 9-block canvas; project managers and reviewers can edit, remove, or add new entries. All changes persist in local browser storage.",
      resetBtn: "Reset Default Canvas",
      addBtn: "Add",
      addTitle: "Add new item",
      deleteTitle: "Remove item",
      savedHint: "Auto-saved locally",
      itemsCountSuffix: "items",
      blocks: {
        keyPartnerships: {
          num: "08",
          title: "Key Partnerships",
          en: "شرکای کلیدی",
          placeholder: "New partner title...",
        },
        keyActivities: {
          num: "07",
          title: "Key Activities",
          en: "فعالیت‌های کلیدی",
          placeholder: "New key activity...",
        },
        keyResources: {
          num: "06",
          title: "Key Resources",
          en: "منابع کلیدی",
          placeholder: "New key resource...",
        },
        valuePropositions: {
          num: "02",
          title: "Value Propositions",
          en: "ارزش‌های پیشنهادی",
          placeholder: "New value proposition...",
        },
        customerRelationships: {
          num: "04",
          title: "Customer Relationships",
          en: "ارتباط با مشتریان",
          placeholder: "New relationship model...",
        },
        channels: {
          num: "03",
          title: "Channels",
          en: "کانال‌های توزیع",
          placeholder: "New channel...",
        },
        customerSegments: {
          num: "01",
          title: "Customer Segments",
          en: "بخش‌های مشتریان",
          placeholder: "New customer segment...",
        },
        costStructure: {
          num: "09",
          title: "Cost Structure",
          en: "ساختار هزینه‌ها",
          placeholder: "New cost item...",
        },
        revenueStreams: {
          num: "05",
          title: "Revenue Streams",
          en: "جریان‌های درآمدی",
          placeholder: "New revenue stream...",
        },
      },
    },
    sec4: {
      eyebrow: "Section 04",
      title: "Competitor Analysis & FitLand Strategic Differentiation Matrix",
      subtitle:
        "Objective comparison of the closest direct Iranian competitors (Gymoa and Dambel) alongside global fitness benchmarks against FitLand, including Educational Exercise Library capabilities (no fabricated prices, market shares, or user stats; unverified metrics are marked 'Requires Further Research').",
      headers: [
        "Comparison Criteria",
        "FitLand",
        "Gymoa",
        "Dambel",
        "Trainerize / TrueCoach",
        "NTC / Hevy / MyFitnessPal",
        "HomeFit & Traditional Gyms",
      ],
      rows: [
        {
          feature: "Solution Type & Focus",
          fitland: "Unified Web/Mobile platform with 3 roles (Member, Coach, Gym)",
          cells: [
            { text: "Iranian digital gym, coach, athlete profile & workout platform" },
            { text: "Iranian gym, coach & athlete app with workout/diet & daily habit tracking" },
            { text: "Global online coaching platform (Coach-Client)" },
            { text: "Global exercise library, workout logger & calorie apps" },
            { text: "Pre-recorded home videos (HomeFit) / paper & chat" },
          ],
        },
        {
          feature: "Educational Exercise Library",
          fitland: "Upcoming Roadmap Addition (Bilingual library with target muscles, proper form & direct coach plan linking)",
          fitlandHighlight: true,
          cells: [
            { text: "Custom workout plan authoring (full interactive library depth requires research)" },
            { text: "Digital workout routines & training guidance" },
            { text: "Yes (large English-only video library)" },
            { text: "Yes (industry-leading animated/video English library)" },
            { text: "Non-searchable video packs / no structured library" },
          ],
        },
        {
          feature: "Value Prop & Revenue Model",
          fitland: "All-in-one gym + coach + athlete + store; subscriptions, commissions & gear sales",
          cells: [
            { text: "Gym digitization & body-analysis tracking; club/coach subscription model" },
            { text: "Coach-athlete sync with sleep/water/nutrition & AI analysis; platform plans" },
            { text: "Coach roster management; monthly USD B2B SaaS" },
            { text: "Standardized workout logging; Freemium / USD plans" },
            { text: "One-off video sales / manual cash gym tuition" },
          ],
        },
        {
          feature: "Installment Payment (BNPL)",
          fitland: "Yes (0% interest in 2 to 6 installments with transparent schedule)",
          fitlandHighlight: true,
          cells: [
            { text: "Requires Further Research", research: true },
            { text: "Requires Further Research", research: true },
            { text: "No (USD / international cards only)" },
            { text: "No (foreign currency billing)" },
            { text: "Cash upfront / risky manual reception IOUs" },
          ],
        },
        {
          feature: "Booking & Collision Prevention",
          fitland: "Yes (anti-collision engine for time slots, studio & coach)",
          fitlandHighlight: true,
          cells: [
            { text: "Gym & staff organization (session collision engine requires verification)" },
            { text: "Member & club management (slot collision engine requires verification)" },
            { text: "Coach calendar only; no in-person gym capacity control" },
            { text: "No (solo workout focus)" },
            { text: "No (frequent scheduling overlaps)" },
          ],
        },
        {
          feature: "Dashboard & Progress Analytics",
          fitland: "Live weight, muscle dimensions & periodic progress charts",
          cells: [
            { text: "Dedicated athlete profile & body-composition progress tracking" },
            { text: "Daily sleep, hydration, meal, supplement & workout analytics" },
            { text: "Pro client progress & habit tracking charts" },
            { text: "Detailed training volume, PR & calorie analytics" },
            { text: "Very limited or no charting" },
          ],
        },
        {
          feature: "Plan-Integrated Store",
          fitland: "Yes (gear recommended directly for active training plans)",
          cells: [
            { text: "Gym-management focused (integrated store requires verification)" },
            { text: "Coaching & daily habit tracking focused" },
            { text: "Not available" },
            { text: "Brand store only (NTC outside Iran)" },
            { text: "Ad-hoc accessories / physical gym snack bar" },
          ],
        },
        {
          feature: "Bilingual Support (Persian RTL / English LTR)",
          fitland: "Full bilingual (Persian RTL + English LTR) & Light/Dark themes",
          fitlandHighlight: true,
          cells: [
            { text: "Persian localized for Iran" },
            { text: "Persian (Web & Android via Cafe Bazaar / Myket)" },
            { text: "None (English only, international billing barriers)" },
            { text: "None (English only, payment/sanction barriers)" },
            { text: "Persian, but no unified software workflow" },
          ],
        },
        {
          feature: "Pricing, Market Share & Financials",
          fitland: "Academic project in validation phase",
          cells: [
            { text: "Requires Further Research", research: true },
            { text: "Requires Further Research", research: true },
            { text: "Requires Further Research", research: true },
            { text: "Requires Further Research", research: true },
            { text: "Fragmented — Requires Field Research", research: true },
          ],
        },
      ],
      profilesTitle: "In-Depth Analysis of Direct Iranian Competitors (Gymoa & Dambel) & Global Leaders",
      profilesSubtitle:
        "Detailed breakdown of 6 competitors closely aligned with FitLand's tri-sided gym/coach/athlete model and upcoming Educational Exercise Library.",
      profileLabels: {
        valueProp: "Value Proposition:",
        revenue: "Revenue Model:",
        library: "Exercise Library:",
        strengths: "Strengths:",
        weaknesses: "Weaknesses:",
        fitlandEdge: "FitLand Differentiation:",
        marketData: "Market Share & Stats:",
      },
      profiles: [
        {
          name: "Gymoa (جیموا)",
          tag: "Direct Iranian Competitor",
          tone: "orange",
          valueProp: "Unified digital platform for managing gyms, organizing coaches, maintaining athlete profiles, authoring workout plans, and tracking body-analysis progress.",
          revenue: "Subscription / club-panel model for gyms and trainers (exact pricing requires research).",
          library: "Supports tailored bodybuilding plans; depth of interactive educational exercise library requires field verification.",
          strengths: "Directly addresses all three actors (gym, coach, athlete), emphasizes body analysis, and is built specifically for the Iranian market.",
          weaknesses: "Opportunities remain around 0% installment tuition workflows, plan-linked equipment e-commerce, and full bilingual RTL/LTR support.",
          fitlandEdge: "Combines the 3-role core with transparent 0% installment schedules, collision-free booking, plan-integrated store, and a bilingual Educational Exercise Library.",
          marketData: "Requires Further Research",
        },
        {
          name: "Dambel (دمبل)",
          tag: "Direct Iranian Competitor",
          tone: "green",
          valueProp: "Comprehensive Iranian fitness platform connecting clubs, coaches, and athletes with digital workout/diet plans, daily logs (sleep, water, meals, supplements), and AI-assisted analytics.",
          revenue: "Platform and subscription tiers for clubs, coaches, and athletes (exact pricing requires research).",
          library: "Digital workout routines and training tracking, with strong emphasis on daily lifestyle logging.",
          strengths: "Holistic athlete tracking (sleep, hydration, supplements, diet, workouts), Web + Android distribution (Cafe Bazaar / Myket), and analytics charts.",
          weaknesses: "Less focus on integrated equipment commerce, structured BNPL membership installments, and full Persian/English bilingual UX.",
          fitlandEdge: "Eliminates upfront tuition friction via clear installment billing, adds anti-collision studio booking, plan-linked store, and a structured bilingual Exercise Library.",
          marketData: "Requires Further Research",
        },
        {
          name: "Trainerize / TrueCoach",
          tag: "Global Coaching Benchmark",
          tone: "blue",
          valueProp: "Dedicated coaching SaaS for rapid workout creation, habit tracking, and client roster management.",
          revenue: "Monthly B2B SaaS subscription scaled by active client count.",
          library: "Extensive English-only video exercise library assignable directly to client schedules.",
          strengths: "Mature coach-client workflow, deep progress reporting, and fast program authoring.",
          weaknesses: "No Persian RTL support, USD billing inaccessible locally, no physical gym capacity management or local store.",
          fitlandEdge: "Brings global coaching standards natively localized (RTL/LTR bilingual) with local installment billing and gym/store integration.",
          marketData: "Requires Further Research",
        },
        {
          name: "Nike Training Club / Hevy / MyFitnessPal",
          tag: "Global Exercise Library Leaders",
          tone: "purple",
          valueProp: "High-production educational movement libraries, set/rep logging, and training volume analytics.",
          revenue: "Freemium, foreign-currency Pro subscriptions, and brand ecosystem.",
          library: "Among the strongest global movement libraries with muscle-group tagging and form cues.",
          strengths: "Top-tier instructional quality, clean muscle categorization, and fast workout tracking.",
          weaknesses: "No local human coaches, zero integration with Iranian gyms, no Persian interface, and payment/access barriers.",
          fitlandEdge: "Delivers a comparable bilingual Educational Exercise Library connected directly to real local coaches and gyms.",
          marketData: "Requires Further Research",
        },
        {
          name: "HomeFit",
          tag: "Home Workout Alternative",
          tone: "orange",
          valueProp: "Ready-made home workout video courses requiring no gym membership.",
          revenue: "Upfront cash sales of video packages and basic accessories.",
          library: "Locked inside pre-recorded courses rather than an interactive, filterable exercise library.",
          strengths: "Low entry barrier for beginners exercising at home.",
          weaknesses: "Rigid non-personalized programs, minimal progress analytics, and no live coach feedback loop.",
          fitlandEdge: "Coach-personalized routines, quantitative body measurement charts, and hybrid gym + home usability.",
          marketData: "Requires Further Research",
        },
        {
          name: "Traditional Gym Systems (Paper & Messengers)",
          tag: "Dominant Legacy Alternative",
          tone: "slate",
          valueProp: "In-person coaching managed through paper notebooks, Excel sheets, and Telegram/WhatsApp chats.",
          revenue: "Upfront monthly cash tuition and physical club snack bar.",
          library: "None; movement form is taught verbally or via scattered ad-hoc links.",
          strengths: "Zero software onboarding for legacy coaches and direct face-to-face contact.",
          weaknesses: "Lost paper plans, frequent double-bookings, no progress history, lump-sum payment friction, and error-prone accounting.",
          fitlandEdge: "Digitizes the exact gym workflow with <3-minute plan creation, automated collision prevention, and financial clarity.",
          marketData: "Fragmented — Requires Field Research",
        },
      ],
      exerciseLibraryCallout: {
        badge: "Upcoming Strategic Advantage",
        title: "Why Adding an 'Educational Exercise Library' Elevates FitLand's Competitive Edge",
        desc: "Direct Iranian competitors like Gymoa and Dambel focus heavily on club management and daily logs, while global apps like Trainerize and Hevy/NTC stand out for structured movement libraries. Adding a bilingual Educational Exercise Library lets FitLand athletes check proper form, target muscles, difficulty levels, and common mistakes while coaches attach movements straight into client plans.",
        highlights: [
          "Structured filtering by primary muscle group, difficulty level (beginner to advanced), and required equipment",
          "Step-by-step execution cues, breathing guidance, and common posture warnings to minimize injury risk",
          "Direct integration with the Coach Plan Editor (<3 min authoring) and smart gear recommendations in FitLand Store",
        ],
      },
    },
    sec5: {
      eyebrow: "Section 05",
      title: "User Personas & 5-Stage Customer Journey Map",
      subtitle:
        "Psychological and behavioral modeling of our two core stakeholders (Member Athlete & Certified Coach) alongside the 5-stage journey from Awareness to Retention.",
      labels: {
        goals: "Goals & Motivations:",
        pains: "Pain Points & Frustrations:",
        digital: "Digital Behavior:",
      },
      personas: [
        {
          initial: "A",
          avatarTone: "orange",
          name: "Ali Rezaei (Target Athlete)",
          role: "Software Engineer, 26, Yazd",
          goals:
            "Lose 8 kg of abdominal fat, correct desk-related posture hunch, and increase daily energy.",
          pains:
            "Forgetting exercise movements, inconsistent weight logging, high lump-sum annual membership fees.",
          digital:
            "Online 4+ hours daily; prefers fast, zero-friction websites and uses online BMI calculators.",
        },
        {
          initial: "S",
          avatarTone: "blue",
          name: "Sara Mohammadi (Certified Coach)",
          role: "Official Fitness Coach, 31, Tehran",
          goals:
            "Manage 30 athletes simultaneously with zero session overlaps, grow income via group classes, and rank as a top coach.",
          pains:
            "Sending repetitive Telegram messages, clients forgetting timely tuition payments, lacking historical training logs.",
          digital:
            "Active on Instagram with 12K followers; requires a responsive panel that loads instantly on mobile and tablet.",
        },
      ],
      journeyTitle: "5-Stage Customer Journey Map",
      journeyLabels: {
        action: "User Action:",
        feeling: "Feeling & Mindset:",
        touchpoint: "Touchpoints:",
      },
      journeySteps: [
        {
          step: "1. Awareness",
          action: "Sees an Instagram post or runs the free BMI calculator on-site",
          feeling: "Curiosity and recognition of the need for change",
          touchpoint: "Landing page, online calculator, social media",
        },
        {
          step: "2. Consideration",
          action: "Compares membership plans, reviews coach bios and success stories",
          feeling: "Evaluating value-for-money and trusting coach expertise",
          touchpoint: "/plans page, /trainers page, member testimonials",
        },
        {
          step: "3. Purchase",
          action: "Selects the Gold plan, picks installments, and pays down payment",
          feeling: "Relief from avoiding a heavy lump sum and smooth checkout",
          touchpoint: "Demo installment payment modal, confirmation alert",
        },
        {
          step: "4. Usage",
          action: "Receives coach workout plan, books calendar sessions, logs weekly weight",
          feeling: "High motivation and continuous weekly coach guidance",
          touchpoint: "Member dashboard, workout schedule, weight chart",
        },
        {
          step: "5. Retention & Loyalty",
          action: "Sees measurable weight loss on charts, pays next installment, renews plan",
          feeling: "Achieving tangible results and referring friends to FitLand",
          touchpoint: "Monthly analytics report, committed member badge",
        },
      ],
    },
    sec6: {
      eyebrow: "Section 06",
      title: "Digital Marketing Strategy & AIDA Sales Funnel",
      subtitle:
        "Planning user acquisition, conversion, activation, and retention through an Inbound marketing mix and physical gym partnerships.",
      stages: [
        {
          letter: "A",
          tone: "attention",
          title: "Attention",
          sub: "Creating initial awareness among target audiences",
          items: [
            "Organic SEO for high-intent keywords: 'BMI Calculator', 'Online Bodybuilding Plan', 'Hypertrophy Diet'.",
            "Short-form form-correction Instagram Reels produced by official FitLand coaches.",
            "Co-branded partner banners placed at entrances of selected physical gyms.",
          ],
        },
        {
          letter: "I",
          tone: "interest",
          title: "Interest",
          sub: "Demonstrating how FitLand differs from traditional methods",
          items: [
            "Interactive online calculator displaying daily calories and BMI in 3 seconds.",
            "Real transformation stories backed by concrete numbers (e.g., -12 kg in 4 months with verified charts).",
            "Ability to inspect coach credentials, videos, and resumes before signing up.",
          ],
        },
        {
          letter: "D",
          tone: "desire",
          title: "Desire",
          sub: "Removing decision barriers and fear of loss",
          items: [
            "Zero-interest installment option eliminating financial hesitation at signup.",
            "Guaranteed collision-free session booking and under-24h coach response time.",
            "3-day free trial or satisfaction money-back guarantee.",
          ],
        },
        {
          letter: "A",
          tone: "action",
          title: "Action",
          sub: "Ultra-fast, frictionless registration flow",
          items: [
            "Single-step registration requiring only 3 fields (name, email, password).",
            "Effortless payment gateway with official invoice and transparent installment table.",
            "Instant onboarding guiding users straight to their first body measurement and coach selection.",
          ],
        },
      ],
    },
    sec7: {
      eyebrow: "Section 07",
      title: "Revenue Model & Dynamic Unit Economics Calculator",
      subtitle:
        "Real-time calculation of CAC, LTV, Churn, ARPU, and business growth health ratio based on configurable assumptions.",
      controlsTitle: "Financial Model Input Variables (Assumptions)",
      controlsSub:
        "Adjust the sliders below to recalculate LTV, recurring revenue, and payback period in real time:",
      sliders: {
        users: "Active Platform Users:",
        usersUnit: "users",
        subPrice: "Average Monthly Membership Price:",
        churn: "Monthly Churn Rate:",
        churnHelp: "Percentage of members who do not renew each month.",
        cac: "Customer Acquisition Cost (CAC):",
      },
      resultsTitle: "Analytical Output & Core Platform Health KPIs",
      metrics: {
        arpu: "Average Revenue Per User (ARPU)",
        arpuSub: "Formula: Subscription + Avg. Class Commission Share",
        lifespan: "Customer Lifespan",
        lifespanSub: "Formula: 1 / Churn Rate",
        monthsUnit: "mo",
        ltv: "Customer Lifetime Value (LTV)",
        ltvSub: "Formula: ARPU × Lifespan",
        ratio: "LTV : CAC Ratio (Viability Index)",
        ratioSub: "Standard Benchmark: Minimum 3.0x",
      },
      banner: {
        mrr: "Projected Monthly Gross Revenue (MRR):",
        arr: "Annualized Run-Rate (ARR):",
        payback: "CAC Payback Period:",
      },
      conclusionTitle: "Academic Conclusion:",
      conclusionBody: (ratio) =>
        `The current LTV/CAC ratio is ${ratio}x the acquisition cost, indicating a strong economic safety margin and sustainable scalability for FitLand.`,
    },
    sec8: {
      eyebrow: "Section 08",
      title: "Security, Privacy & Role-Based Access Architecture (RBAC)",
      subtitle:
        "Structural transparency, protection of personal body measurements and photos, and explicit disclosure of local/demo environment boundaries.",
      rbacTitle: "Role-Based Access Control (RBAC)",
      rbacItems: [
        {
          role: "Member:",
          desc: "Access strictly restricted to personal workout plans, payments, booked classes, and body measurements; zero access to other members' data.",
        },
        {
          role: "Trainer:",
          desc: "Access to assigned athletes, editing their workout/nutrition plans, and session calendar; zero access to global financial reports or other coaches' rosters.",
        },
        {
          role: "Admin:",
          desc: "Full visibility over user directory, role assignment, store inventory management, and consolidated revenue reports.",
        },
      ],
      disclosureTitle: "Demo Environment Transparency (Demo Disclosure)",
      disclosureHeading: "Explicit Academic Evaluation Statement:",
      disclosureBody:
        "Current authentication and session persistence are implemented over LocalStorage for streamlined academic presentation. In a commercial Production release, this layer will be replaced by secure JWT tokens and HttpOnly cookies backed by a hardened server. All payments are simulated demos and no real banking transactions occur.",
    },
    sec9: {
      eyebrow: "Section 09",
      title: "Product Strategic Roadmap",
      subtitle:
        "Phased execution plan from the academic MVP to nationwide commercialization and health hardware integrations.",
      phases: [
        {
          phase: "Phase 1: Initial MVP — Current Status",
          status: "Completed ✓",
          statusClass: "completed",
          items: [
            "Tri-role core architecture (Member, Trainer, Admin)",
            "Online class booking system with collision-prevention engine",
            "Smart BMI calculator and interactive Unit Economics simulator",
            "Full bilingual support (Persian RTL / English LTR) & Light/Dark themes",
            "Demo installment payment system with due-date schedules",
          ],
        },
        {
          phase: "Phase 2: Field Validation & Gym Pilot (Q1 2027)",
          status: "In Progress",
          statusClass: "in-progress",
          items: [
            "Pilot deployment across 3 selected fitness clubs in Yazd",
            "Integration with Shaparak banking gateway and SnappPay / DigiPay BNPL",
            "In-app real-time coach-athlete chat powered by WebSockets",
            "Field usability testing with 100 athletes and UX feedback logging",
          ],
        },
        {
          phase: "Phase 3: AI & Automated Form Analysis (Q3 2027)",
          status: "Planned",
          statusClass: "planned",
          items: [
            "Computer-vision exercise form analysis to correct Squat and Deadlift posture",
            "AI-powered smart meal substitutions matching remaining daily calories",
            "Wearable sync (Apple Health / Google Fit) for automatic heart-rate & calorie import",
          ],
        },
        {
          phase: "Phase 4: Nationwide Scale & B2B Gym ERP (2028)",
          status: "Long-Term Vision",
          statusClass: "future",
          items: [
            "Comprehensive Gym ERP including QR turnstile access and attendance control",
            "Nationwide online coach marketplace with verified national rankings",
            "Software franchising suite for chain fitness brands",
          ],
        },
      ],
    },
  },
};
