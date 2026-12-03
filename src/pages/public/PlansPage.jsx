import { useState } from "react";
import { Check, Crown, CreditCard, AlertCircle, CheckCircle2, Scale } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { dataService } from "../../services/dataService";
import MockPaymentModal from "../../components/common/MockPaymentModal";

export default function PlansPage() {
  const { t, formatCurrency, formatNumber, isRtl } = useLanguage();
  const { user } = useAuth();
  const plans = dataService.getPlans();

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [refreshTick, setRefreshTick] = useState(0);

  const memberId = user?.id || "member-1";

  const handleOpenPayment = (plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  // Used to force re-read of active plan orders after checkout
  void refreshTick;

  const comparisonRows = [
    {
      label: isRtl ? "مدت اعتبار" : "Validity Duration",
      getVal: (p) =>
        isRtl
          ? `${formatNumber(p.durationDays)} روز`
          : `${formatNumber(p.durationDays)} days`,
    },
    {
      label: isRtl ? "قیمت کل" : "Total Price",
      getVal: (p) => formatCurrency(p.price),
    },
    {
      label: isRtl ? "هزینه تقریبی ماهانه" : "Approx. Monthly Rate",
      getVal: (p) =>
        formatCurrency(Math.round(p.price / Math.max(1, p.durationDays / 30))),
    },
    {
      label: isRtl ? "پرداخت اقساطی بدون بهره (دمو)" : "Demo Installment Option",
      getVal: () => (isRtl ? "دارد (۲ تا ۶ قسط)" : "Available (2–6 mo)"),
    },
    {
      label: isRtl ? "کد تخفیف (FITLAND10 / YAZD20)" : "Coupon Eligibility",
      getVal: () => (isRtl ? "پشتیبانی می‌شود" : "Supported"),
    },
    {
      label: isRtl ? "برنامه تمرینی و تغذیه اختصاصی" : "Workout & Nutrition Plans",
      getVal: (p) =>
        p.durationDays >= 90
          ? isRtl
            ? "اختصاصی با مربی"
            : "Personalized Coach Plan"
          : isRtl
          ? "برنامه پایه"
          : "Starter Plan",
    },
    {
      label: isRtl ? "آنالیز بدنی و پیگیری پیشرفت" : "Body Progress & Charts",
      getVal: () => (isRtl ? "کامل در پنل عضو" : "Full Member Portal"),
    },
  ];

  return (
    <div className="page-container plans-page">
      <section className="page-hero">
        <span className="eyebrow">{t("navPlans")}</span>
        <h1>
          {isRtl
            ? "پلن‌های عضویت و تعرفه‌های فیت‌لند"
            : "FitLand Membership Plans & Pricing"}
        </h1>
        <p>
          {isRtl
            ? "پلن‌ها را مقایسه کنید، کد تخفیف بزنید و اشتراک مناسب را با پرداخت کامل یا اقساطی دمو ثبت کنید."
            : "Compare membership tiers side by side, apply valid coupons, and test full or installment demo checkout."}
        </p>
      </section>

      {successMsg && (
        <div className="notification-toast success">
          <CheckCircle2 size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      <section className="plans-grid">
        {plans.map((plan) => {
          const featuresList = isRtl ? plan.features : plan.featuresEn || plan.features;
          const isAlreadyActive = dataService.hasActivePlanOrder(memberId, plan.id);
          return (
            <article
              className={`plan-card ${plan.popular ? "popular-plan" : ""}`}
              key={plan.id}
            >
              {plan.popular && (
                <div className="popular-label">
                  <Crown size={15} /> {isRtl ? "پیشنهاد ویژه اعضا" : "Most Popular"}
                </div>
              )}

              {isAlreadyActive && (
                <div className="p2-active-plan-chip">
                  <CheckCircle2 size={14} />
                  <span>{isRtl ? "سفارش فعال ثبت‌شده" : "Active Order Recorded"}</span>
                </div>
              )}

              <h2>{isRtl ? plan.name : plan.nameEn}</h2>
              <p>{isRtl ? plan.description : plan.descriptionEn}</p>

              <div className="plan-price">{formatCurrency(plan.price)}</div>

              <span className="plan-duration">
                {isRtl
                  ? `مدت اعتبار: ${formatNumber(plan.durationDays)} روز`
                  : `Validity: ${formatNumber(plan.durationDays)} days`}
              </span>

              <ul>
                {featuresList.map((feature, index) => (
                  <li key={index}>
                    <Check size={17} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="plan-cta-actions">
                <button
                  type="button"
                  className="chic-btn chic-btn-primary w-full"
                  onClick={() => handleOpenPayment(plan)}
                >
                  <CreditCard size={16} />
                  <span>
                    {isRtl ? "خرید نقدی یا اقساطی" : "Buy Now or Pay in Installments"}
                  </span>
                </button>

                <span className="installment-tag-sub">
                  {isRtl
                    ? "پیش‌پرداخت ۲۰٪ تا ۵۰٪ + اقساط ۲ تا ۶ ماهه + کد تخفیف"
                    : "20%–50% down payment + 2 to 6 installments + coupon support"}
                </span>
              </div>
            </article>
          );
        })}
      </section>

      {/* Side-by-Side Plan Comparison Table */}
      <section className="p2-plan-compare-section">
        <div className="p2-compare-head">
          <Scale size={20} style={{ color: "var(--primary)" }} />
          <div>
            <h2>{isRtl ? "جدول مقایسه سریع پلن‌های عضویت" : "Side-by-Side Plan Comparison"}</h2>
            <p className="text-muted">
              {isRtl
                ? "تمامی امکانات، مدت اعتبار و نرخ ماهانه پلن‌ها را پیش از انتخاب مقایسه کنید."
                : "Compare duration, effective monthly rate, installments, and coaching features before purchasing."}
            </p>
          </div>
        </div>

        <div className="table-responsive">
          <table className="case-table p2-compare-table">
            <thead>
              <tr>
                <th>{isRtl ? "ویژگی / معیار" : "Feature / Criterion"}</th>
                {plans.map((p) => (
                  <th key={p.id} className={p.popular ? "col-fitland" : ""}>
                    {isRtl ? p.name : p.nameEn}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, idx) => (
                <tr key={idx}>
                  <td className="td-strong">{row.label}</td>
                  {plans.map((p) => (
                    <td key={p.id} className={p.popular ? "col-fitland" : ""}>
                      {row.getVal(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="academic-plans-notice">
        <AlertCircle size={18} className="text-primary shrink-0" />
        <p>
          {t("demoNotice")}{" "}
          {isRtl
            ? "شما می‌توانید با کلیک روی هر پلن، کد تخفیف (مثلاً FITLAND10) را اعمال کرده و فرآیند کامل صدور سفارش، فاکتور یکتا و جدول سررسید اقساط را تست نمایید."
            : "Click any tier to apply a demo coupon (e.g., FITLAND10) and test complete order creation, unique invoicing, and installment schedules."}
        </p>
      </div>

      {selectedPlan && (
        <MockPaymentModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          item={{
            planId: selectedPlan.id,
            title: selectedPlan.name,
            titleEn: selectedPlan.nameEn,
            price: selectedPlan.price,
            type: "membership",
          }}
          onSuccess={(inv, ord) => {
            setRefreshTick((v) => v + 1);
            setSuccessMsg(
              isRtl
                ? `سفارش ${ord.id} و فاکتور ${inv.id} با موفقیت ثبت شدند (قابل مشاهده در پنل عضو).`
                : `Order ${ord.id} and invoice ${inv.id} recorded successfully (visible in Member Portal).`
            );
            setTimeout(() => setSuccessMsg(""), 7000);
          }}
        />
      )}
    </div>
  );
}
