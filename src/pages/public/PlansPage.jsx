import { useState } from "react";
import { Check, Crown, CreditCard, AlertCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { dataService } from "../../services/dataService";
import MockPaymentModal from "../../components/common/MockPaymentModal";

export default function PlansPage() {
  const { t, formatCurrency, formatNumber, isRtl } = useLanguage();
  const plans = dataService.getPlans();

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleOpenPayment = (plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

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
            ? "با توجه به هدف و مدت فعالیتت، اشتراک مناسب خود را انتخاب کن؛ با قابلیت پرداخت اقساطی بدون بهره."
            : "Choose the tier that matches your fitness timeline, backed by zero-interest flexible installment plans."}
        </p>
      </section>

      {successMsg && (
        <div className="notification-toast success">
          <span>{successMsg}</span>
        </div>
      )}

      <section className="plans-grid">
        {plans.map((plan) => {
          const featuresList = isRtl ? plan.features : plan.featuresEn || plan.features;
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
                    ? "⚡ پیش‌پرداخت ۳۰٪ + اقساط ۲ تا ۶ ماهه"
                    : "30% down payment + 2 to 6 monthly installments"}
                </span>
              </div>
            </article>
          );
        })}
      </section>

      <div className="academic-plans-notice">
        <AlertCircle size={18} className="text-primary shrink-0" />
        <p>
          {t("demoNotice")}{" "}
          {isRtl
            ? "شما می‌توانید با کلیک روی هر پلن، فرآیند کامل صدور فاکتور، پرداخت پیش‌پرداخت و تولید جدول سررسید اقساط را تست نمایید."
            : "Click any tier to test the complete digital invoice, down payment, and installment schedule generator."}
        </p>
      </div>

      {selectedPlan && (
        <MockPaymentModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          item={{
            title: selectedPlan.name,
            titleEn: selectedPlan.nameEn,
            price: selectedPlan.price,
            type: "membership",
          }}
          onSuccess={(inv) => {
            setSuccessMsg(
              isRtl
                ? `فاکتور ${inv.id} با موفقیت صادر و پیش‌پرداخت ثبت گردید.`
                : `Invoice ${inv.id} issued and demo down payment recorded.`
            );
            setTimeout(() => setSuccessMsg(""), 6000);
          }}
        />
      )}
    </div>
  );
}
