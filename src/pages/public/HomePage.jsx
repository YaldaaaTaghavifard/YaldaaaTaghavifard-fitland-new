import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChartNoAxesCombined,
  ClipboardList,
  HeartPulse,
  ShoppingBag,
  Flame,
  CheckCircle2,
  Trophy,
  Scale,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const HERO_IMAGE = "/src/assets/images/hero_fitness_athletes_1794241066452.jpg";
const COACH_IMAGE = "/src/assets/images/coach_workout_session_1794241067173.jpg";
const COMMUNITY_IMAGE = "/src/assets/images/gym_community_lifestyle_1794241067159.jpg";

const homeContent = {
  fa: {
    eyebrow: "پلتفرم جامع هوشمند تناسب اندام و مربیگری تخصصی",
    heroTitle1: "مسیر تحول اندام شما،",
    heroTitle2: " از همین لحظه شروع می‌شود",
    heroSub:
      "در فیت‌لند تمرینات، برنامه‌های غذایی، تقویم جلسات با مربیان ارشد و شاخص‌های بدنی‌تان را در محیطی یکپارچه و مدرن مدیریت کنید. بدون حدس و گمان، با هدف‌گذاری دقیق ورزشی گام بردارید.",
    ctaPrimary: "عضویت و شروع رایگان",
    ctaBmi: "محاسبه رایگان BMI و کالری",
    guarantees: [
      "برنامه‌های اختصاصی بر اساس توان بدنی",
      "پشتیبانی و ارتباط مستقیم با مربی",
      "ثبت و نمودار تحلیل تغییرات وزن",
    ],
    heroAlt: "ورزشکاران فیت‌لند در حال تمرین تخصصی",
    float1Title: "کالری‌سوزی فعال",
    float1Val: "۵۴۰ کیلوکالری",
    float2Title: "تضمین کیفیت تمرین",
    float2Val: "مربیان رسمی فدراسیون",
    float3Text: "پایش هوشمند ضربان و پیشرفت مداوم",
    stats: [
      { value: "۴,۸۰۰+", label: "ورزشکار فعال در پلتفرم" },
      { value: "۱۲۰+", label: "برنامه تمرینی و تغذیه‌ای" },
      { value: "۳۵+", label: "مربی ارشد با مدرک رسمی" },
      { value: "۹۸.۶٪", label: "رضایت اعضا از نتایج بدنی" },
    ],
    featuresTag: "امکانات اختصاصی فیت‌لند",
    featuresTitle: "همه ابزارهای ارتقای تناسب اندام، در یک پنل هوشمند",
    featuresDesc:
      "از طراحی برنامه‌های تمرینی دقیق تا مشاوره تغذیه، ثبت دوره‌ای سنجه‌ها و خرید تجهیزات استاندارد باشگاهی.",
    bento1: {
      kicker: "مربیگری ۱ به ۱",
      title: "جلسات اختصاصی و تقویم رزرو هوشمند",
      desc: "زمان‌های خالی مربی خود را ببینید، جلسات تمرین خصوصی رزرو کنید و پس از هر جلسه بازخورد و اصلاحیه دریافت نمایید.",
      link: "مشاهده لیست مربیان",
    },
    bento2: {
      kicker: "آنالیز هوشمند",
      title: "ثبت و رصد دقیق پیشرفت",
      desc: "ثبت هفتگی وزن، دور بازو، سینه، کمر و درصد چربی با رسم خودکار نمودارهای تحلیلی و مقایسه دوره‌ای.",
      m1Lbl: "دقت محاسبات",
      m1Val: "۹۹.۲٪",
      m2Lbl: "شاخص‌های ثبت‌شده",
      m2Val: "۸ سنجه کلیدی",
    },
    bento3: {
      kicker: "تغذیه و کالری‌شماری",
      title: "رژیم متناسب با اهداف شما",
      desc: "برنامه غذایی دقیق با تعیین سهم پروتئین، کربوهیدرات و ریزمغذی‌ها متناسب با دوره‌های چربی‌سوزی، حجم یا ثبات وزن.",
      m1Lbl: "تنوع وعده‌ها",
      m1Val: "۱۰۰٪ منعطف",
      m2Lbl: "هدف‌گذاری",
      m2Val: "علمی و پایدار",
    },
    bento4: {
      kicker: "جامعه ورزشکاران",
      title: "انگیزه بی‌پایان در کنار ورزشکاران دیگر",
      desc: "در چالش‌های ورزشی ماهانه شرکت کنید، دستاوردهایتان را به اشتراک بگذارید و در محیطی مثبت و پرانرژی رشد کنید.",
      link: "بررسی اشتراک‌ها و پلن‌ها",
    },
    bento5: {
      kicker: "تجهیزات ورزشی",
      title: "فروشگاه اختصاصی فیت‌لند",
      desc: "انواع کش‌های مقاومتی، شیکرهای استاندارد، مت‌های ضدلغزش و دمبل با ارسال سریع و ضمانت سلامت کالا.",
      link: "ورود به فروشگاه",
    },
    calcTag: "ابزار آنلاین رایگان",
    calcTitle: "محاسبه‌گر هوشمند شاخص توده بدنی (BMI) و کالری روزانه",
    calcDesc:
      "مشخصات فیزیکی خود را وارد کنید تا وضعیت توده بدنی، سطح کالری تثبیت و کالری پیشنهادی برای چربی‌سوزی یا عضله‌سازی در همان لحظه محاسبه شود.",
    calcPoints: [
      { strong: "فرمول استاندارد بالینی:", text: "بر مبنای معادلات جهانی WHO و Harris-Benedict" },
      { strong: "پیشنهاد کالری تفکیک‌شده:", text: "کالری نگه‌دارنده، چربی‌سوزی و عضله‌سازی بدون تحلیل بافت" },
      { strong: "پلن تمرینی متناظر:", text: "اتصال نتایج به برنامه ورزشی مربی در صورت ثبت‌نام" },
    ],
    calcCtaText: "می‌خواهید بر اساس این نتایج برنامه بگیرید؟",
    calcCtaBtn: "دریافت برنامه اختصاصی",
    genderLbl: "جنسیت",
    male: "آقا",
    female: "خانم",
    heightLbl: "قد (سانتی‌متر)",
    weightLbl: "وزن (کیلوگرم)",
    ageLbl: "سن (سال)",
    ageUnit: "سال",
    activityLbl: "سطح فعالیت بدنی",
    activities: [
      { val: 1.2, label: "کم‌تحرک (فعالیت روزمره کم)" },
      { val: 1.375, label: "متوسط (۱ تا ۳ روز تمرین در هفته)" },
      { val: 1.55, label: "فعال (۳ تا ۵ روز تمرین ورزشی)" },
      { val: 1.725, label: "بسیار پرتحرک (ورزشکار حرفه‌ای)" },
    ],
    bmiLbl: "شاخص توده بدنی (BMI)",
    tdeeLbl: "کالری تثبیت روزانه (TDEE)",
    kcalDay: "کیلوکالری در روز",
    fatLossLbl: "هدف چربی‌سوزی",
    fatLossSub: "کالری پیشنهادی کسری",
    muscleGainLbl: "هدف افزایش حجم عضلانی",
    muscleGainSub: "کالری مازاد پاک",
    bmiStates: {
      normal: { status: "نرمال و متناسب", msg: "شاخص بدنی شما در محدوده استاندارد و سلامت قرار دارد." },
      under: { status: "کمبود وزن", msg: "پیشنهاد می‌شود از رژیم‌های افزایش حجم و کالری مازاد استفاده کنید." },
      over: { status: "اضافه وزن ملایم", msg: "با تمرینات منظم هوازی و اصلاح تغذیه به راحتی به تعادل می‌رسید." },
      obese: { status: "چاقی نیازمند اصلاح", msg: "برنامه تخصصی کنترل کالری و تمرینات بدون فشار مفصلی توصیه می‌شود." },
    },
    stepsTag: "شروع آسان",
    stepsTitle: "چگونه با فیت‌لند شروع کنیم؟",
    stepsDesc: "تنها در سه قدم، برنامه‌ریزی سلامت و تناسب اندامتان را متحول سازید.",
    steps: [
      { num: "۰۱", title: "ثبت‌نام و تکمیل پروفایل", desc: "در کمتر از دو دقیقه حساب کاربری بسازید و اهداف ورزشی، قد، وزن و سابقه تمرینی خود را وارد کنید." },
      { num: "۰۲", title: "انتخاب مربی و دریافت برنامه", desc: "از میان مربیان باسابقه فیت‌لند، مربی موردنظر خود را برگزینید تا پلن تمرین و رژیم اختصاصی‌تان تدوین شود." },
      { num: "۰۳", title: "ثبت پیشرفت و مشاهده تحول", desc: "تمرینات روزانه را ثبت کنید، سنجه‌ها را ماهانه به‌روزرسانی نمایید و شاهد رشد توان و تغییرات فرم بدنی‌تان باشید." },
    ],
    storiesTag: "داستان‌های واقعی موفقیت",
    storiesTitle: "تجربه اعضای واقعی فیت‌لند",
    storiesDesc: "کسانی که با تعهد، نظم و راهنمایی مربیان فیت‌لند به اهداف سلامت و اندام خود دست یافتند.",
    stories: [
      {
        name: "نیما رادمنش",
        role: "عضو فیت‌لند از بهمن ۱۴۰۲",
        result: "کاهش ۱۲ کیلوگرم چربی و تقویت عضلات مرکزی",
        period: "دوره ۴ ماهه تمرین و تغذیه",
        comment:
          "پیگیری منظم مربی در پنل و ثبت دقیق سنجه‌ها باعث شد بعد از سال‌ها بالاخره به وزن ایده‌آلم برسم و انرژی روزانه‌ام دوبرابر بشه.",
        avatarBg: "linear-gradient(135deg, #ff6b35, #ff8c5a)",
      },
      {
        name: "مهسا اکبری",
        role: "عضو فیت‌لند از آبان ۱۴۰۲",
        result: "افزایش حجم عضله خالص و اصلاح وضعیت شانه",
        period: "دوره ۶ ماهه بدنسازی تخصصی",
        comment:
          "برنامه‌های ساختارمند و امکان رزرو جلسات خصوصی به من اعتمادبه‌نفس داد تا حرکات وزنه‌برداری رو با تکنیک صحیح و بدون آسیب انجام بدم.",
        avatarBg: "linear-gradient(135deg, #10b981, #059669)",
      },
      {
        name: "آرش سهرابی",
        role: "عضو فیت‌لند از تیر ۱۴۰۳",
        result: "بهبود چشمگیر استقامت قلبی و رکورد دویدن",
        period: "دوره ۳ ماهه آمادگی جسمانی",
        comment:
          "داشبورد آنالیز عملکرد و یکپارچگی برنامه‌های غذایی باعث شد ریکاوری سریعی داشته باشم و رکوردهای تمرینی‌ام رشد کنه.",
        avatarBg: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
      },
    ],
    finalTag: "فرصت طلایی تندرستی",
    finalTitle: "آماده‌اید بدن ایده‌آل خود را بسازید؟",
    finalDesc: "همین حالا به جمع هزاران ورزشکار فیت‌لند بپیوندید و مسیر حرفه‌ای سلامتی و تناسب اندامتان را آغاز کنید.",
    finalBtn: "عضویت در فیت‌لند",
  },
  en: {
    eyebrow: "All-in-One Smart Fitness & Certified Coaching Platform",
    heroTitle1: "Your Body Transformation",
    heroTitle2: " Starts Right Here",
    heroSub:
      "Manage your workout routines, macro-calibrated meal plans, collision-free coach bookings, and body progress charts in one unified workspace built for real results.",
    ctaPrimary: "Join FitLand Free",
    ctaBmi: "Free BMI & Calorie Calculator",
    guarantees: [
      "Tailored routines calibrated to your fitness level",
      "Direct communication with federation-certified coaches",
      "Automated body metric & weight progress analytics",
    ],
    heroAlt: "FitLand athletes training with certified coaches",
    float1Title: "Active Burn",
    float1Val: "540 kcal",
    float2Title: "Verified Quality",
    float2Val: "Certified Head Coaches",
    float3Text: "Continuous heart-rate & progress telemetry",
    stats: [
      { value: "4,800+", label: "Active Athletes on Platform" },
      { value: "120+", label: "Structured Training & Meal Plans" },
      { value: "35+", label: "Federation-Certified Coaches" },
      { value: "98.6%", label: "Member Satisfaction Rate" },
    ],
    featuresTag: "FitLand Platform Capabilities",
    featuresTitle: "Every Tool You Need to Elevate Fitness, Unified",
    featuresDesc:
      "From precision workout planning and macro guidance to longitudinal body measurements and certified sports gear.",
    bento1: {
      kicker: "1-on-1 Coaching",
      title: "Private Sessions & Conflict-Free Booking",
      desc: "Browse live coach availability, reserve training slots with zero double-booking risk, and get actionable post-session feedback.",
      link: "Explore Coaches",
    },
    bento2: {
      kicker: "Smart Analytics",
      title: "Track Every Body Metric Clearly",
      desc: "Log weekly weight, waist, chest, arms, and body fat with instant trend charts and period-over-period comparisons.",
      m1Lbl: "Calculation Accuracy",
      m1Val: "99.2%",
      m2Lbl: "Tracked Metrics",
      m2Val: "8 Key Biomarkers",
    },
    bento3: {
      kicker: "Nutrition & Macros",
      title: "Meal Plans Aligned to Your Goal",
      desc: "Balanced protein, carb, and micronutrient breakdowns tailored for fat loss, lean hypertrophy, or athletic maintenance.",
      m1Lbl: "Meal Flexibility",
      m1Val: "100% Adaptable",
      m2Lbl: "Methodology",
      m2Val: "Science-Backed",
    },
    bento4: {
      kicker: "Athlete Community",
      title: "Stay Motivated Alongside Driven Peers",
      desc: "Join monthly consistency challenges, hit new personal records, and stay accountable inside a supportive training ecosystem.",
      link: "View Membership Plans",
    },
    bento5: {
      kicker: "Pro Equipment",
      title: "FitLand Certified Gear Store",
      desc: "Adjustable dumbbells, non-slip TPE yoga mats, resistance loop sets, and shakers with fast delivery and flexible installments.",
      link: "Visit Store",
    },
    calcTag: "Free Interactive Tool",
    calcTitle: "Smart BMI & Daily Calorie (TDEE) Calculator",
    calcDesc:
      "Adjust your height, weight, age, and activity level to instantly estimate your Body Mass Index, maintenance calories, and fat-loss or lean-bulk targets.",
    calcPoints: [
      { strong: "Clinical Formula:", text: "Built on WHO BMI brackets and the Harris-Benedict TDEE model" },
      { strong: "Actionable Calorie Targets:", text: "Separate maintenance, cutting deficit, and clean lean-gain benchmarks" },
      { strong: "Coach Integration:", text: "Connect your metrics directly to your personalized FitLand workout plan" },
    ],
    calcCtaText: "Want a custom coach plan built around these numbers?",
    calcCtaBtn: "Get My Custom Plan",
    genderLbl: "Gender",
    male: "Male",
    female: "Female",
    heightLbl: "Height (cm)",
    weightLbl: "Weight (kg)",
    ageLbl: "Age (years)",
    ageUnit: "yrs",
    activityLbl: "Weekly Activity Level",
    activities: [
      { val: 1.2, label: "Sedentary (Little to no exercise)" },
      { val: 1.375, label: "Moderate (1–3 workouts / week)" },
      { val: 1.55, label: "Active (3–5 workouts / week)" },
      { val: 1.725, label: "Very Active (Competitive athlete)" },
    ],
    bmiLbl: "Body Mass Index (BMI)",
    tdeeLbl: "Daily Maintenance (TDEE)",
    kcalDay: "kcal / day",
    fatLossLbl: "Fat Loss Target",
    fatLossSub: "Sustainable deficit",
    muscleGainLbl: "Lean Muscle Gain",
    muscleGainSub: "Clean surplus",
    bmiStates: {
      normal: { status: "Healthy & Balanced", msg: "Your BMI falls within the healthy clinical reference range." },
      under: { status: "Underweight", msg: "A structured lean-surplus meal plan and progressive strength work are recommended." },
      over: { status: "Slightly Overweight", msg: "Consistent strength + cardio sessions and a mild deficit will restore balance quickly." },
      obese: { status: "Needs Guided Plan", msg: "A coach-supervised calorie plan with joint-friendly conditioning is ideal." },
    },
    stepsTag: "Simple Onboarding",
    stepsTitle: "How to Get Started with FitLand",
    stepsDesc: "Transform your training consistency in three streamlined steps.",
    steps: [
      { num: "01", title: "Create Your Profile", desc: "Register in under 2 minutes and log your height, weight, goals, and preferred training schedule." },
      { num: "02", title: "Choose a Coach & Plan", desc: "Pick a certified FitLand coach and activate your monthly or installment membership tier." },
      { num: "03", title: "Track & Transform", desc: "Follow daily workouts, book conflict-free classes, and watch your body progress charts climb." },
    ],
    storiesTag: "Verified Transformations",
    storiesTitle: "Real Stories from FitLand Athletes",
    storiesDesc: "Members who combined consistency, structured plans, and FitLand coaching to hit their goals.",
    stories: [
      {
        name: "Nima Radmanesh",
        role: "FitLand Member since Feb 2024",
        result: "Lost 12 kg body fat & rebuilt core strength",
        period: "4-Month Coaching & Nutrition Program",
        comment:
          "Consistent check-ins inside the dashboard and clear body charts finally helped me hit my target weight with double the daily energy.",
        avatarBg: "linear-gradient(135deg, #ff6b35, #ff8c5a)",
      },
      {
        name: "Mahsa Akbari",
        role: "FitLand Member since Nov 2023",
        result: "Gained lean muscle & corrected shoulder posture",
        period: "6-Month Strength & Rehab Program",
        comment:
          "Structured workout logs and seamless private session booking gave me the confidence to lift safely with clean technique.",
        avatarBg: "linear-gradient(135deg, #10b981, #059669)",
      },
      {
        name: "Arash Sohrabi",
        role: "FitLand Member since Jul 2024",
        result: "Major cardio endurance & running PR gains",
        period: "3-Month Conditioning Block",
        comment:
          "Having my meal macros and training progress side by side accelerated my recovery and pushed my weekly records to a new high.",
        avatarBg: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
      },
    ],
    finalTag: "Start Your Next Chapter",
    finalTitle: "Ready to Build Your Strongest Self?",
    finalDesc: "Join thousands of athletes training smarter with certified coaches, flexible installments, and measurable progress.",
    finalBtn: "Join FitLand Now",
  },
};

export default function HomePage() {
  const { language, isRtl, formatNumber } = useLanguage();
  const c = homeContent[language] || homeContent.fa;
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;

  const [calcGender, setCalcGender] = useState("male");
  const [calcHeight, setCalcHeight] = useState(175);
  const [calcWeight, setCalcWeight] = useState(74);
  const [calcAge, setCalcAge] = useState(26);
  const [calcActivity, setCalcActivity] = useState(1.375);

  const bmiResult = useMemo(() => {
    const heightInMeters = calcHeight / 100;
    const bmi = (calcWeight / (heightInMeters * heightInMeters)).toFixed(1);
    const numBmi = parseFloat(bmi);

    let stateObj = c.bmiStates.normal;
    let statusClass = "text-emerald-500";

    if (numBmi < 18.5) {
      stateObj = c.bmiStates.under;
      statusClass = "text-amber-500";
    } else if (numBmi >= 25 && numBmi < 30) {
      stateObj = c.bmiStates.over;
      statusClass = "text-orange-500";
    } else if (numBmi >= 30) {
      stateObj = c.bmiStates.obese;
      statusClass = "text-red-500";
    }

    const bmr =
      calcGender === "male"
        ? 88.362 + 13.397 * calcWeight + 4.799 * calcHeight - 5.677 * calcAge
        : 447.593 + 9.247 * calcWeight + 3.098 * calcHeight - 4.33 * calcAge;

    const tdee = Math.round(bmr * calcActivity);
    const fatLossCal = Math.round(tdee - 450);
    const muscleGainCal = Math.round(tdee + 350);

    return {
      bmi,
      status: stateObj.status,
      statusClass,
      message: stateObj.msg,
      tdee,
      fatLossCal,
      muscleGainCal,
    };
  }, [calcGender, calcHeight, calcWeight, calcAge, calcActivity, c]);

  return (
    <div className="home-page-chic">
      {/* HERO SECTION */}
      <section className="chic-hero-section">
        <div className="container chic-hero-grid">
          <div className="chic-hero-text">
            <div className="chic-hero-eyebrow">
              <span className="eyebrow-glow-dot" />
              <Flame size={15} className="text-primary" />
              <span>{c.eyebrow}</span>
            </div>

            <h1 className="chic-hero-title">
              {c.heroTitle1}
              <span className="chic-hero-gradient">{c.heroTitle2}</span>
            </h1>

            <p className="chic-hero-subtitle">{c.heroSub}</p>

            <div className="chic-hero-cta-group">
              <Link to="/register" className="chic-btn chic-btn-primary">
                <span>{c.ctaPrimary}</span>
                <DirArrow size={18} />
              </Link>

              <a href="#bmi-calculator" className="chic-btn chic-btn-ghost">
                <Scale size={18} />
                <span>{c.ctaBmi}</span>
              </a>
            </div>

            <div className="chic-hero-guarantees">
              {c.guarantees.map((g, idx) => (
                <div className="guarantee-item" key={idx}>
                  <CheckCircle2 size={16} className="text-primary" />
                  <span>{g}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="chic-hero-media">
            <div className="chic-media-frame">
              <img
                src={HERO_IMAGE}
                alt={c.heroAlt}
                className="chic-hero-img"
                loading="eager"
              />
              <div className="chic-hero-overlay-scrim" />

              <div className="chic-float-card float-top-right">
                <div className="float-icon-box bg-orange">
                  <Flame size={20} />
                </div>
                <div>
                  <span className="float-title">{c.float1Title}</span>
                  <strong className="float-metric">{c.float1Val}</strong>
                </div>
              </div>

              <div className="chic-float-card float-bottom-left">
                <div className="float-icon-box bg-green">
                  <Trophy size={20} />
                </div>
                <div>
                  <span className="float-title">{c.float2Title}</span>
                  <strong className="float-metric">{c.float2Val}</strong>
                </div>
              </div>

              <div className="chic-float-pill float-center-bottom">
                <HeartPulse size={16} className="text-rose-500 animate-pulse" />
                <span>{c.float3Text}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY STATS STRIP */}
      <section className="chic-stats-strip">
        <div className="container chic-stats-grid">
          {c.stats.map((stat, idx) => (
            <div className="chic-stat-item" key={idx}>
              <strong className="chic-stat-val">{stat.value}</strong>
              <span className="chic-stat-lbl">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* BENTO SHOWCASE SECTION */}
      <section className="chic-section">
        <div className="container">
          <div className="chic-section-header">
            <span className="chic-section-tag">
              <Sparkles size={14} />
              {c.featuresTag}
            </span>
            <h2 className="chic-section-title">{c.featuresTitle}</h2>
            <p className="chic-section-desc">{c.featuresDesc}</p>
          </div>

          <div className="chic-bento-grid">
            <div className="bento-card bento-feature-large">
              <div className="bento-img-wrap">
                <img
                  src={COACH_IMAGE}
                  alt={c.bento1.title}
                  className="bento-bg-img"
                  loading="lazy"
                />
                <div className="bento-scrim" />
              </div>
              <div className="bento-content">
                <span className="bento-kicker">{c.bento1.kicker}</span>
                <h3 className="bento-title">{c.bento1.title}</h3>
                <p className="bento-desc">{c.bento1.desc}</p>
                <Link to="/trainers" className="bento-link">
                  <span>{c.bento1.link}</span>
                  <DirArrow size={16} />
                </Link>
              </div>
            </div>

            <div className="bento-card bento-stat-card">
              <div className="bento-icon-badge">
                <ChartNoAxesCombined size={24} />
              </div>
              <span className="bento-kicker">{c.bento2.kicker}</span>
              <h3 className="bento-title">{c.bento2.title}</h3>
              <p className="bento-desc">{c.bento2.desc}</p>
              <div className="bento-mini-stat">
                <div>
                  <small>{c.bento2.m1Lbl}</small>
                  <strong>{c.bento2.m1Val}</strong>
                </div>
                <div>
                  <small>{c.bento2.m2Lbl}</small>
                  <strong>{c.bento2.m2Val}</strong>
                </div>
              </div>
            </div>

            <div className="bento-card bento-stat-card">
              <div className="bento-icon-badge">
                <ClipboardList size={24} />
              </div>
              <span className="bento-kicker">{c.bento3.kicker}</span>
              <h3 className="bento-title">{c.bento3.title}</h3>
              <p className="bento-desc">{c.bento3.desc}</p>
              <div className="bento-mini-stat">
                <div>
                  <small>{c.bento3.m1Lbl}</small>
                  <strong>{c.bento3.m1Val}</strong>
                </div>
                <div>
                  <small>{c.bento3.m2Lbl}</small>
                  <strong>{c.bento3.m2Val}</strong>
                </div>
              </div>
            </div>

            <div className="bento-card bento-feature-large">
              <div className="bento-img-wrap">
                <img
                  src={COMMUNITY_IMAGE}
                  alt={c.bento4.title}
                  className="bento-bg-img"
                  loading="lazy"
                />
                <div className="bento-scrim" />
              </div>
              <div className="bento-content">
                <span className="bento-kicker">{c.bento4.kicker}</span>
                <h3 className="bento-title">{c.bento4.title}</h3>
                <p className="bento-desc">{c.bento4.desc}</p>
                <Link to="/plans" className="bento-link">
                  <span>{c.bento4.link}</span>
                  <DirArrow size={16} />
                </Link>
              </div>
            </div>

            <div className="bento-card bento-cta-card">
              <div className="bento-cta-inner">
                <div className="bento-icon-badge bg-primary-soft">
                  <ShoppingBag size={24} className="text-primary" />
                </div>
                <div>
                  <span className="bento-kicker">{c.bento5.kicker}</span>
                  <h3 className="bento-title">{c.bento5.title}</h3>
                  <p className="bento-desc">{c.bento5.desc}</p>
                </div>
                <Link to="/store" className="chic-btn chic-btn-primary">
                  <span>{c.bento5.link}</span>
                  <DirArrow size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE TOOL: BMI & CALORIE CALCULATOR */}
      <section className="chic-section chic-calc-section" id="bmi-calculator">
        <div className="container">
          <div className="calc-card-wrapper">
            <div className="calc-info-col">
              <span className="chic-section-tag">
                <Scale size={14} />
                {c.calcTag}
              </span>
              <h2 className="calc-main-title">{c.calcTitle}</h2>
              <p className="calc-main-desc">{c.calcDesc}</p>

              <div className="calc-feature-list">
                {c.calcPoints.map((pt, idx) => (
                  <div className="calc-feature-point" key={idx}>
                    <div className="point-dot" />
                    <div>
                      <strong>{pt.strong}</strong> {pt.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="calc-cta-box">
                <span>{c.calcCtaText}</span>
                <Link to="/register" className="chic-btn chic-btn-primary">
                  <span>{c.calcCtaBtn}</span>
                  <DirArrow size={16} />
                </Link>
              </div>
            </div>

            <div className="calc-tool-col">
              <div className="calc-interactive-panel">
                <div className="calc-form-group">
                  <label className="calc-label">{c.genderLbl}</label>
                  <div className="calc-gender-toggle">
                    <button
                      type="button"
                      className={`gender-btn ${calcGender === "male" ? "active" : ""}`}
                      onClick={() => setCalcGender("male")}
                    >
                      {c.male}
                    </button>
                    <button
                      type="button"
                      className={`gender-btn ${calcGender === "female" ? "active" : ""}`}
                      onClick={() => setCalcGender("female")}
                    >
                      {c.female}
                    </button>
                  </div>
                </div>

                <div className="calc-sliders-grid">
                  <div className="calc-slider-item">
                    <div className="slider-header">
                      <span>{c.heightLbl}</span>
                      <strong>{formatNumber(calcHeight)} cm</strong>
                    </div>
                    <input
                      type="range"
                      min="140"
                      max="210"
                      value={calcHeight}
                      onChange={(e) => setCalcHeight(Number(e.target.value))}
                      className="calc-range-input"
                    />
                  </div>

                  <div className="calc-slider-item">
                    <div className="slider-header">
                      <span>{c.weightLbl}</span>
                      <strong>{formatNumber(calcWeight)} kg</strong>
                    </div>
                    <input
                      type="range"
                      min="40"
                      max="140"
                      value={calcWeight}
                      onChange={(e) => setCalcWeight(Number(e.target.value))}
                      className="calc-range-input"
                    />
                  </div>

                  <div className="calc-slider-item">
                    <div className="slider-header">
                      <span>{c.ageLbl}</span>
                      <strong>
                        {formatNumber(calcAge)} {c.ageUnit}
                      </strong>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="75"
                      value={calcAge}
                      onChange={(e) => setCalcAge(Number(e.target.value))}
                      className="calc-range-input"
                    />
                  </div>

                  <div className="calc-slider-item">
                    <div className="slider-header">
                      <span>{c.activityLbl}</span>
                    </div>
                    <select
                      value={calcActivity}
                      onChange={(e) => setCalcActivity(Number(e.target.value))}
                      className="calc-select"
                    >
                      {c.activities.map((a) => (
                        <option key={a.val} value={a.val}>
                          {a.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="calc-result-box">
                  <div className="result-metric-row">
                    <div className="result-tile">
                      <span className="tile-lbl">{c.bmiLbl}</span>
                      <strong className="tile-score">{bmiResult.bmi}</strong>
                      <span className={`tile-tag ${bmiResult.statusClass}`}>
                        {bmiResult.status}
                      </span>
                    </div>

                    <div className="result-tile">
                      <span className="tile-lbl">{c.tdeeLbl}</span>
                      <strong className="tile-score text-primary">
                        {formatNumber(bmiResult.tdee)}
                      </strong>
                      <small className="tile-sub">{c.kcalDay}</small>
                    </div>
                  </div>

                  <p className="result-note">{bmiResult.message}</p>

                  <div className="calorie-goals-row">
                    <div className="goal-col">
                      <span className="goal-title">{c.fatLossLbl}</span>
                      <strong className="goal-value text-emerald-500">
                        {formatNumber(bmiResult.fatLossCal)} kcal
                      </strong>
                      <small>{c.fatLossSub}</small>
                    </div>

                    <div className="goal-col">
                      <span className="goal-title">{c.muscleGainLbl}</span>
                      <strong className="goal-value text-orange-500">
                        {formatNumber(bmiResult.muscleGainCal)} kcal
                      </strong>
                      <small>{c.muscleGainSub}</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="chic-section">
        <div className="container">
          <div className="chic-section-header">
            <span className="chic-section-tag">
              <Sparkles size={14} />
              {c.stepsTag}
            </span>
            <h2 className="chic-section-title">{c.stepsTitle}</h2>
            <p className="chic-section-desc">{c.stepsDesc}</p>
          </div>

          <div className="chic-steps-grid">
            {c.steps.map((st) => (
              <div className="chic-step-card" key={st.num}>
                <span className="step-badge-num">{st.num}</span>
                <h3 className="step-title">{st.title}</h3>
                <p className="step-desc">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBER SUCCESS STORIES */}
      <section className="chic-section chic-testimonials-section">
        <div className="container">
          <div className="chic-section-header">
            <span className="chic-section-tag">
              <Trophy size={14} />
              {c.storiesTag}
            </span>
            <h2 className="chic-section-title">{c.storiesTitle}</h2>
            <p className="chic-section-desc">{c.storiesDesc}</p>
          </div>

          <div className="chic-testimonials-grid">
            {c.stories.map((story, i) => (
              <div className="chic-testimonial-card" key={i}>
                <div className="testimonial-header">
                  <div
                    className="testimonial-avatar"
                    style={{ background: story.avatarBg }}
                  >
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <strong className="testimonial-name">{story.name}</strong>
                    <span className="testimonial-role">{story.role}</span>
                  </div>
                </div>

                <div className="testimonial-badge-box">
                  <span className="testimonial-period">{story.period}</span>
                  <strong className="testimonial-result">{story.result}</strong>
                </div>

                <p className="testimonial-quote">
                  {isRtl ? `«${story.comment}»` : `"${story.comment}"`}
                </p>

                <div className="testimonial-stars">{"★".repeat(5)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="chic-final-cta-section">
        <div className="container">
          <div className="chic-cta-box">
            <div className="cta-left-text">
              <span className="cta-tag">{c.finalTag}</span>
              <h2 className="cta-title">{c.finalTitle}</h2>
              <p className="cta-desc">{c.finalDesc}</p>
            </div>

            <div className="cta-right-btn">
              <Link to="/register" className="chic-btn chic-btn-light">
                <span>{c.finalBtn}</span>
                <DirArrow size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}