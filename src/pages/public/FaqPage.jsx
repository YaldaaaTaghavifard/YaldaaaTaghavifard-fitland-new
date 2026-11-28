import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const faqDataByLang = {
  fa: [
    {
      category: "پرداخت و اقساط",
      items: [
        {
          q: "پرداخت اقساطی فیت‌لند چگونه کار می‌کند و آیا نیاز به چک یا ضامن دارد؟",
          a: "سیستم اقساطی فیت‌لند بدون نیاز به چک صیادی یا ضامن طراحی شده است. شما در زمان ثبت‌نام تنها ۳۰ درصد پیش‌پرداخت را واریز کرده و مابقی را در ۲ تا ۶ قسط ماهانه بدون بهره پرداخت می‌کنید.",
        },
        {
          q: "آیا پرداخت‌های این سایت آزمایشی (Demo) هستند؟",
          a: "بله، در این نسخه آموزشی و دانشگاهی، تمام درگاه‌های پرداخت کاملاً آزمایشی (Mock/Demo) هستند و هیچ پولی از کارت واقعی کسر نمی‌گردد.",
        },
        {
          q: "در صورت لغو اشتراک، وضعیت اقساط باقیمانده چه خواهد شد؟",
          a: "در صورت انصراف در ۷ روز اول دوره، کل مبلغ پیش‌پرداخت بازگردانده شده و اقساط آتی باطل می‌شوند.",
        },
      ],
    },
    {
      category: "تمرین و مربیگری",
      items: [
        {
          q: "برنامه تمرینی اختصاصی من چه زمانی آماده می‌شود؟",
          a: "پس از ثبت‌نام و تکمیل پرسشنامه تندرستی، مربی منتخب شما حداکثر ظرف مدت ۲۴ تا ۴۸ ساعت برنامه اختصاصی تمرین و جدول تغذیه شما را در پنل بارگذاری می‌کند.",
        },
        {
          q: "اگر در یک ساعت دو جلسه رزرو کنم، سیستم چه برخوردی دارد؟",
          a: "فیت‌لند مجهز به موتور هوشمند Collision Prevention است که مانع از تداخل زمانی می‌شود و به شما اجازه رزرو دو سانس همزمان را نمی‌دهد.",
        },
        {
          q: "آیا می‌توانم مربی خود را در طول دوره تغییر دهم؟",
          a: "بله، در پایان هر ماه یا از طریق ارسال تیکت به مدیریت می‌توانید مربی اختصاصی خود را بر اساس تخصص موردنظر تعویض نمایید.",
        },
      ],
    },
    {
      category: "فروشگاه و ارسال",
      items: [
        {
          q: "آیا محصولات فروشگاه دارای گارانتی اصالت هستند؟",
          a: "کلیه تجهیزات و مکمل‌های ورزشی دارای نشان استاندارد، تاییدیه اصالت کالا و ۷ روز ضمانت بازگشت بی‌قیدوشرط می‌باشند.",
        },
        {
          q: "هزینه و زمان ارسال کالا چگونه است؟",
          a: "برای سفارش‌های بالای ۵۰۰ هزار تومان ارسال کاملاً رایگان است. سفارش‌ها در شهر یزد ظرف ۲ ساعت و در سایر شهرها ظرف ۲ الی ۳ روز کاری تحویل می‌گردند.",
        },
      ],
    },
  ],
  en: [
    {
      category: "Payments & Installments",
      items: [
        {
          q: "How do FitLand installments work? Do I need a guarantor or check?",
          a: "FitLand installments require zero physical checks or guarantors. You pay a 30% upfront down payment and split the remaining balance into 2 to 6 interest-free monthly installments.",
        },
        {
          q: "Are payments on this website simulated (Demo)?",
          a: "Yes. Because this is an academic university demonstration project, every checkout and installment flow is strictly Mock/Demo and never charges real bank cards.",
        },
        {
          q: "What happens to remaining installments if I cancel early?",
          a: "If you cancel within the first 7 days of your membership, your down payment is refunded in full and all future scheduled installments are voided.",
        },
      ],
    },
    {
      category: "Training & Coaching",
      items: [
        {
          q: "When will my personalized workout and nutrition plan be ready?",
          a: "Once you register and complete your initial body profile, your selected coach publishes your custom training and meal plan to your portal within 24–48 hours.",
        },
        {
          q: "What happens if I try to book two classes at the same time?",
          a: "FitLand includes an automated Collision Prevention engine that detects overlapping dates and hours and blocks double bookings before they happen.",
        },
        {
          q: "Can I switch my assigned coach during my membership?",
          a: "Yes, you can request a coach switch at the end of any billing cycle or by messaging support to match your updated training goals.",
        },
      ],
    },
    {
      category: "Store & Delivery",
      items: [
        {
          q: "Are FitLand store products covered by an authenticity guarantee?",
          a: "All fitness gear and accessories carry verified authenticity certification and a 7-day hassle-free return guarantee.",
        },
        {
          q: "How fast is shipping and what does it cost?",
          a: "Orders above 500,000 TOMAN qualify for free shipping, with 2-hour express delivery in Yazd and 2–3 business days nationwide.",
        },
      ],
    },
  ],
};

export default function FaqPage() {
  const { t, language, isRtl } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [openItems, setOpenItems] = useState({ "0-0": true });

  const faqData = faqDataByLang[language] || faqDataByLang.fa;

  const toggleItem = (key) => {
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const filteredFaq = useMemo(() => {
    if (!searchTerm.trim()) return faqData;
    const term = searchTerm.toLowerCase();

    return faqData
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (it) =>
            it.q.toLowerCase().includes(term) ||
            it.a.toLowerCase().includes(term)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [searchTerm, faqData]);

  return (
    <div className="page-container faq-page">
      <section className="page-hero">
        <span className="eyebrow">{t("navFaq")}</span>
        <h1>
          {isRtl
            ? "سؤالات متداول ورزشکاران و مربیان"
            : "Frequently Asked Questions"}
        </h1>
        <p>
          {isRtl
            ? "پاسخ به متداول‌ترین پرسش‌ها درباره عضویت، پرداخت اقساطی، رزرو و امکانات فیت‌لند."
            : "Answers to the most common questions about memberships, installments, class booking, and coaching."}
        </p>

        <div className="faq-search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder={
              isRtl ? "جست‌وجوی سؤال یا موضوع..." : "Search a question or topic..."
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      <div className="faq-content-wrapper">
        {filteredFaq.length === 0 ? (
          <div className="text-center py-12">
            <HelpCircle size={40} className="mx-auto text-muted mb-2" />
            <p>
              {isRtl
                ? "سؤالی مطابق با جست‌وجوی شما پیدا نشد."
                : "No matching questions found for your search."}
            </p>
          </div>
        ) : (
          filteredFaq.map((cat, catIdx) => (
            <div className="faq-category-block" key={catIdx}>
              <h3 className="faq-cat-title">{cat.category}</h3>

              <div className="faq-items-list">
                {cat.items.map((item, itemIdx) => {
                  const itemKey = `${catIdx}-${itemIdx}`;
                  const isOpen = !!openItems[itemKey];

                  return (
                    <div
                      className={`faq-item-card ${isOpen ? "open" : ""}`}
                      key={itemIdx}
                    >
                      <button
                        type="button"
                        className="faq-question-btn"
                        onClick={() => toggleItem(itemKey)}
                      >
                        <span className="faq-q-text">{item.q}</span>
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>

                      {isOpen && (
                        <div className="faq-answer-body">
                          <p>{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}

        <div className="faq-bottom-cta">
          <MessageCircle size={32} className="text-primary" />
          <div>
            <h4>
              {isRtl
                ? "سؤال دیگری دارید که در اینجا نبود؟"
                : "Still have another question?"}
            </h4>
            <p>
              {isRtl
                ? "تیم پشتیبانی ما همه‌روزه آماده پاسخگویی به شماست."
                : "Our support specialists are ready to help you every day."}
            </p>
          </div>
          <Link to="/contact" className="chic-btn chic-btn-primary">
            <span>{isRtl ? "ارتباط با پشتیبانی" : "Contact Support"}</span>
            {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
          </Link>
        </div>
      </div>
    </div>
  );
}
