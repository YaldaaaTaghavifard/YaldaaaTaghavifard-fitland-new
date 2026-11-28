import { Target, Heart, ShieldCheck, Users } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const valuesByLang = {
  fa: [
    {
      icon: Target,
      title: "هدف‌گذاری هوشمند",
      text: "برای هر عضو مسیر مشخصی بر اساس اهداف ورزشی او تعریف می‌کنیم.",
    },
    {
      icon: Heart,
      title: "سلامت و تندرستی",
      text: "توجه به پیشرفت مستمر و ایجاد عادت‌های سالم در زندگی.",
    },
    {
      icon: ShieldCheck,
      title: "اعتماد و شفافیت",
      text: "اطلاعات عضویت، پرداخت‌ها و برنامه‌ها به‌صورت شفاف قابل مشاهده هستند.",
    },
    {
      icon: Users,
      title: "همراهی مربیان",
      text: "ارتباط مؤثر اعضا و مربیان برای پیگیری بهتر روند پیشرفت.",
    },
  ],
  en: [
    {
      icon: Target,
      title: "Smart Goal Setting",
      text: "Every member receives a tailored roadmap aligned with their exact body and performance goals.",
    },
    {
      icon: Heart,
      title: "Sustainable Wellness",
      text: "Focused on steady progress and building healthy long-term habits rather than short-term fixes.",
    },
    {
      icon: ShieldCheck,
      title: "Trust & Transparency",
      text: "Memberships, installment schedules, and workout logs stay fully transparent at all times.",
    },
    {
      icon: Users,
      title: "Dedicated Coaching",
      text: "Seamless collaboration between athletes and certified trainers for real accountability.",
    },
  ],
};

function AboutPage() {
  const { t, language, isRtl } = useLanguage();
  const values = valuesByLang[language] || valuesByLang.fa;

  return (
    <div className="page-container">
      <section className="page-hero">
        <span className="eyebrow">{t("navAbout")}</span>
        <h1>
          {isRtl ? (
            <>
              مسیر سلامتی، با <span>فیت‌لند</span>
            </>
          ) : (
            <>
              Your Wellness Journey, Powered by <span>FitLand</span>
            </>
          )}
        </h1>
        <p>
          {isRtl
            ? "فیت‌لند یک بستر دیجیتال برای مدیریت تجربه ورزشی، ارتباط اعضا و مربیان و پیگیری پیشرفت افراد است."
            : "FitLand is a unified digital platform built to manage athletic training, coach collaboration, bookings, and measurable body progress."}
        </p>
      </section>

      <section className="about-content">
        <div>
          <h2>{isRtl ? "ما چه کاری انجام می‌دهیم؟" : "What We Do"}</h2>
          <p>
            {isRtl
              ? "در فیت‌لند تلاش می‌کنیم خدمات باشگاه ورزشی را در یک محیط یکپارچه ارائه دهیم؛ از مشاهده کلاس‌ها و رزرو جلسات تا دریافت برنامه تمرینی، بررسی پیشرفت و خرید محصولات ورزشی."
              : "At FitLand, we bring the entire modern fitness club experience into one coherent workspace—from class schedules and collision-free booking to custom workout routines, nutrition tracking, and certified sports gear."}
          </p>
        </div>

        <div className="about-highlight">
          <strong>FitLand</strong>
          <span>
            {isRtl
              ? "یک تجربه یکپارچه برای ورزش و تندرستی"
              : "One unified platform for fitness & coaching"}
          </span>
        </div>
      </section>

      <section className="values-section">
        <h2>{isRtl ? "ارزش‌های اصلی ما" : "Our Core Values"}</h2>
        <div className="feature-grid">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <article className="feature-card" key={index}>
                <Icon size={28} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
