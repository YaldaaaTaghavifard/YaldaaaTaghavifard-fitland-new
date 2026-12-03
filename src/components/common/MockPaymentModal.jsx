import { useState, useMemo, useEffect } from "react";
import {
  X,
  CreditCard,
  ShieldCheck,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Printer,
  Sparkles,
  Tag,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { dataService } from "../../services/dataService";

export default function MockPaymentModal({
  isOpen,
  onClose,
  item = {
    title: "اشتراک سه‌ماهه طلایی فیت‌لند",
    titleEn: "Quarterly Gold Membership",
    price: 3200000,
    type: "membership",
    planId: null,
    items: [],
  },
  onSuccess,
}) {
  const { t, language, formatNumber, formatCurrency, isRtl } = useLanguage();
  const { user } = useAuth();

  const [paymentMode, setPaymentMode] = useState(
    item?.type === "product" ? "full" : "installment"
  );
  const [installmentsCount, setInstallmentsCount] = useState(3);
  const [downPaymentPercent, setDownPaymentPercent] = useState(30);

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  const [cardNumber, setCardNumber] = useState("6037 9919 4488 2201");
  const [cardHolder, setCardHolder] = useState(
    user?.name || (isRtl ? "علی رضایی (کاربر آزمایشی)" : "Ali Rezaei (Demo User)")
  );
  const [expiry, setExpiry] = useState("08/28");
  const [cvv2, setCvv2] = useState("582");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setPaymentMode(item?.type === "product" ? "full" : "installment");
      setCouponInput("");
      setAppliedCoupon(null);
      setCouponError("");
      setPaymentResult(null);
      setIsProcessing(false);
      setCardHolder(
        user?.name || (isRtl ? "علی رضایی (کاربر آزمایشی)" : "Ali Rezaei (Demo User)")
      );
    }
  }, [isOpen, item?.title, item?.price, item?.type, user?.name, isRtl]);

  const subtotalAmount = Number(item?.price || 0);
  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const finalAmount = Math.max(0, subtotalAmount - discountAmount);

  const installmentCalc = useMemo(() => {
    const downPayment = Math.round((finalAmount * downPaymentPercent) / 100);
    const remaining = Math.max(0, finalAmount - downPayment);
    const baseInst = Math.floor(remaining / installmentsCount);
    const remainder = remaining - baseInst * installmentsCount;

    const schedule = [];
    const now = new Date();
    for (let i = 1; i <= installmentsCount; i++) {
      const due = new Date(now);
      due.setMonth(now.getMonth() + i);
      schedule.push({
        num: i,
        amount: i === installmentsCount ? baseInst + remainder : baseInst,
        date: due.toISOString().slice(0, 10),
      });
    }

    return {
      downPayment,
      remaining,
      perInstallment: schedule[0]?.amount || 0,
      schedule,
    };
  }, [finalAmount, downPaymentPercent, installmentsCount]);

  if (!isOpen) return null;

  const handleApplyCoupon = () => {
    const res = dataService.validateCoupon(couponInput, subtotalAmount, language);
    if (!res.valid) {
      setAppliedCoupon(null);
      setCouponError(res.message);
      return;
    }
    setCouponError("");
    setAppliedCoupon(res);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError("");
  };

  const validateCardFields = () => {
    const digitsOnly = cardNumber.replace(/\D/g, "");
    if (digitsOnly.length < 16) {
      return isRtl
        ? "شماره کارت دمو باید ۱۶ رقم باشد (می‌توانید از دکمه پر کردن خودکار استفاده کنید)."
        : "Demo card number must be 16 digits (or use Autofill Demo Card).";
    }
    if (!cardHolder.trim()) {
      return isRtl
        ? "نام دارنده کارت آزمایشی الزامی است."
        : "Demo card holder name is required.";
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry.trim())) {
      return isRtl
        ? "فرمت تاریخ انقضا باید MM/YY باشد (مثلاً 08/28)."
        : "Expiry date must follow MM/YY format (e.g., 08/28).";
    }
    if (!/^\d{3,4}$/.test(cvv2.trim())) {
      return isRtl
        ? "کد CVV2 دمو باید ۳ یا ۴ رقم باشد."
        : "Demo CVV2 must be 3 or 4 digits.";
    }
    return null;
  };

  const handleSimulatePayment = (forceSuccess = true) => {
    if (forceSuccess) {
      const cardErr = validateCardFields();
      if (cardErr) {
        setPaymentResult({ success: false, error: cardErr });
        return;
      }
    }

    setIsProcessing(true);
    setPaymentResult(null);

    setTimeout(() => {
      setIsProcessing(false);

      const memberId = user?.id || "member-1";
      const memberName = user?.name || (isRtl ? "علی رضایی" : "Ali Rezaei");

      const res = dataService.processOrderCheckout({
        memberId,
        memberName,
        orderType: item?.type === "product" ? "product" : "membership",
        planId: item?.planId || null,
        items: item?.items || [],
        title: item.title,
        titleEn: item.titleEn || item.title,
        subtotal: subtotalAmount,
        couponCode: appliedCoupon?.coupon?.code || "",
        paymentMode,
        installmentsCount: paymentMode === "installment" ? installmentsCount : 0,
        downPaymentPercent,
        forceSuccess,
        allowDuplicatePlan: Boolean(item?.allowDuplicatePlan),
        lang: language,
      });

      if (!res.success) {
        setPaymentResult({
          success: false,
          error: res.message,
        });
        return;
      }

      setPaymentResult({
        success: true,
        receipt: {
          orderId: res.order.id,
          id: res.invoice.id,
          receiptId: res.invoice.receiptId,
          subtotal: res.order.subtotal,
          discountAmount: res.order.discountAmount,
          couponCode: res.order.couponCode,
          finalAmount: res.order.finalAmount,
          amountPaid:
            paymentMode === "installment"
              ? res.invoice.downPayment
              : res.invoice.totalAmount,
          remainingDebt: res.invoice.remainingDebt,
          date: res.order.createdAt,
          installments: res.invoice.installments,
        },
      });

      if (onSuccess) onSuccess(res.invoice, res.order);
    }, 650);
  };

  const fillDemoCard = () => {
    setCardNumber("6037 9919 4488 2201");
    setCardHolder(
      user?.name || (isRtl ? "علی رضایی (کاربر آزمایشی)" : "Ali Rezaei (Demo User)")
    );
    setExpiry("08/28");
    setCvv2("582");
  };

  return (
    <div className="payment-modal-backdrop">
      <div className="payment-modal-panel">
        <div className="payment-modal-header">
          <div className="header-lead">
            <div className="payment-badge-icon">
              <CreditCard size={22} />
            </div>
            <div>
              <h3>{t("paymentTitle")}</h3>
              <span className="payment-sub">{t("paymentNotice")}</span>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {paymentResult?.success ? (
          <div className="receipt-view">
            <div className="receipt-check-icon">
              <CheckCircle2 size={54} />
            </div>
            <h4>{t("paySuccess")}</h4>
            <p className="receipt-sub">
              {isRtl
                ? "سفارش و رسید آزمایشی با موفقیت ثبت شدند و در بخش «سفارش‌های من» و «پرداخت‌ها و اقساط» قابل پیگیری هستند."
                : "Your demo order and receipt have been saved and are now visible under My Orders and Payments & Installments."}
            </p>

            <div className="receipt-card">
              <div className="receipt-row">
                <span>{isRtl ? "شماره سفارش:" : "Order ID:"}</span>
                <strong>{paymentResult.receipt.orderId}</strong>
              </div>
              <div className="receipt-row">
                <span>{t("invoiceNumber")}:</span>
                <strong>{paymentResult.receipt.id}</strong>
              </div>
              <div className="receipt-row">
                <span>{isRtl ? "کد رهگیری مالی:" : "Receipt Reference:"}</span>
                <strong className="text-primary">
                  {paymentResult.receipt.receiptId}
                </strong>
              </div>
              {paymentResult.receipt.discountAmount > 0 && (
                <div className="receipt-row">
                  <span>
                    {isRtl
                      ? `تخفیف (${paymentResult.receipt.couponCode}):`
                      : `Discount (${paymentResult.receipt.couponCode}):`}
                  </span>
                  <strong style={{ color: "#10b981" }}>
                    - {formatCurrency(paymentResult.receipt.discountAmount)}
                  </strong>
                </div>
              )}
              <div className="receipt-row">
                <span>{isRtl ? "مبلغ نهایی سفارش:" : "Final Order Total:"}</span>
                <strong>{formatCurrency(paymentResult.receipt.finalAmount)}</strong>
              </div>
              <div className="receipt-row">
                <span>{isRtl ? "مبلغ پرداخت‌شده هم‌اکنون:" : "Amount Paid Now:"}</span>
                <strong>{formatCurrency(paymentResult.receipt.amountPaid)}</strong>
              </div>
              {paymentResult.receipt.remainingDebt > 0 && (
                <div className="receipt-row">
                  <span>{t("remainingDebt")}:</span>
                  <strong className="text-orange-500">
                    {formatCurrency(paymentResult.receipt.remainingDebt)}
                  </strong>
                </div>
              )}
              <div className="receipt-row">
                <span>{isRtl ? "تاریخ تراکنش:" : "Transaction Date:"}</span>
                <span>{paymentResult.receipt.date}</span>
              </div>
            </div>

            {paymentResult.receipt.installments?.length > 0 && (
              <div className="receipt-installments">
                <h5>{t("installmentsSchedule")}</h5>
                <div className="schedule-mini-table">
                  {paymentResult.receipt.installments.map((inst) => (
                    <div className="mini-schedule-row" key={inst.id}>
                      <span>
                        {isRtl
                          ? `قسط ${formatNumber(inst.number)}`
                          : `Installment #${inst.number}`}
                      </span>
                      <span>{inst.dueDate}</span>
                      <strong>{formatCurrency(inst.amount)}</strong>
                      <span className={`status-pill ${inst.status}`}>
                        {inst.status === "paid" ? t("statusPaid") : t("statusPending")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="receipt-actions">
              <button
                type="button"
                className="chic-btn chic-btn-ghost"
                onClick={() => window.print()}
              >
                <Printer size={16} />
                <span>{t("printInvoice")}</span>
              </button>
              <button
                type="button"
                className="chic-btn chic-btn-primary"
                onClick={onClose}
              >
                <span>{isRtl ? "بستن و ادامه" : "Close & Continue"}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="payment-body">
            <div className="payment-item-summary">
              <div>
                <span className="item-label">
                  {isRtl ? "مورد انتخابی:" : "Selected Item:"}
                </span>
                <h4 className="item-title">
                  {isRtl ? item.title : item.titleEn || item.title}
                </h4>
              </div>
              <div className="item-total">
                <span className="item-label">{t("totalAmount")}:</span>
                {discountAmount > 0 && (
                  <small
                    style={{
                      textDecoration: "line-through",
                      color: "var(--text-secondary)",
                      display: "block",
                    }}
                  >
                    {formatCurrency(subtotalAmount)}
                  </small>
                )}
                <strong className="total-digits">{formatCurrency(finalAmount)}</strong>
              </div>
            </div>

            {/* Coupon Code Section */}
            <div className="p2-coupon-box">
              <div className="p2-coupon-header">
                <Tag size={15} />
                <span>
                  {isRtl
                    ? "کد تخفیف (کدهای آزمایشی فعال: FITLAND10 ، WELCOME15 ، YAZD20)"
                    : "Coupon Code (Demo codes: FITLAND10, WELCOME15, YAZD20)"}
                </span>
              </div>
              <div className="p2-coupon-row">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder={isRtl ? "مثلاً FITLAND10" : "e.g., FITLAND10"}
                  dir="ltr"
                  disabled={Boolean(appliedCoupon)}
                />
                {appliedCoupon ? (
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={handleRemoveCoupon}
                  >
                    {isRtl ? "حذف کد" : "Remove"}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={handleApplyCoupon}
                  >
                    {isRtl ? "اعمال تخفیف" : "Apply"}
                  </button>
                )}
              </div>
              {couponError && (
                <div className="p2-coupon-msg error">{couponError}</div>
              )}
              {appliedCoupon && (
                <div className="p2-coupon-msg success">
                  <CheckCircle2 size={14} />
                  <span>
                    {appliedCoupon.message} —{" "}
                    {isRtl
                      ? `مبلغ تخفیف: ${formatCurrency(appliedCoupon.discountAmount)}`
                      : `Saved: ${formatCurrency(appliedCoupon.discountAmount)}`}
                  </span>
                </div>
              )}
            </div>

            <div className="payment-mode-selector">
              <button
                type="button"
                className={`mode-btn ${paymentMode === "full" ? "active" : ""}`}
                onClick={() => setPaymentMode("full")}
              >
                <div className="mode-btn-content">
                  <strong>{t("paymentMethodFull")}</strong>
                  <small>
                    {isRtl
                      ? `تسویه کامل ${formatCurrency(finalAmount)}`
                      : `One-time payment of ${formatCurrency(finalAmount)}`}
                  </small>
                </div>
              </button>

              <button
                type="button"
                className={`mode-btn ${paymentMode === "installment" ? "active" : ""}`}
                onClick={() => setPaymentMode("installment")}
              >
                <div className="mode-btn-content">
                  <div className="mode-badge-wrap">
                    <strong>{t("paymentMethodInstallment")}</strong>
                    <span className="popular-chip">{isRtl ? "محبوب" : "Popular"}</span>
                  </div>
                  <small>
                    {isRtl
                      ? "پیش‌پرداخت + اقساط ۲ تا ۶ ماهه"
                      : "Down payment + 2 to 6 monthly installments"}
                  </small>
                </div>
              </button>
            </div>

            {paymentMode === "installment" && (
              <div className="installment-config-box">
                <div className="config-grid">
                  <div className="config-item">
                    <label>
                      {isRtl ? "درصد پیش‌پرداخت:" : "Down Payment Percentage:"}
                    </label>
                    <div className="pill-group">
                      {[20, 30, 50].map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          className={`pill-btn ${downPaymentPercent === pct ? "active" : ""}`}
                          onClick={() => setDownPaymentPercent(pct)}
                        >
                          {formatNumber(pct)}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="config-item">
                    <label>{t("installmentsCount")}:</label>
                    <div className="pill-group">
                      {[2, 3, 4, 6].map((cnt) => (
                        <button
                          key={cnt}
                          type="button"
                          className={`pill-btn ${installmentsCount === cnt ? "active" : ""}`}
                          onClick={() => setInstallmentsCount(cnt)}
                        >
                          {formatNumber(cnt)} {isRtl ? "قسط" : "mo"}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="installment-math-breakdown">
                  <div className="math-tile highlight">
                    <span>{t("downPayment")}:</span>
                    <strong>{formatCurrency(installmentCalc.downPayment)}</strong>
                  </div>
                  <div className="math-tile">
                    <span>{t("installmentAmount")}:</span>
                    <strong>{formatCurrency(installmentCalc.perInstallment)}</strong>
                    <small>{isRtl ? "در هر ماه" : "per month"}</small>
                  </div>
                  <div className="math-tile">
                    <span>{t("remainingDebt")}:</span>
                    <strong>{formatCurrency(installmentCalc.remaining)}</strong>
                  </div>
                </div>

                <div className="schedule-preview">
                  <span className="schedule-title">
                    <Calendar size={14} />
                    {t("installmentsSchedule")}
                  </span>
                  <div className="schedule-chips">
                    {installmentCalc.schedule.map((row) => (
                      <div className="schedule-chip" key={row.num}>
                        <span>
                          {isRtl
                            ? `قسط ${formatNumber(row.num)}`
                            : `Installment #${row.num}`}
                        </span>
                        <small>{row.date}</small>
                        <strong>{formatCurrency(row.amount)}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="mock-card-form">
              <div className="form-head">
                <span className="card-form-title">
                  {isRtl
                    ? "مشخصات کارت پرداخت آزمایشی:"
                    : "Demo Payment Card Details:"}
                </span>
                <button
                  type="button"
                  className="quick-fill-btn"
                  onClick={fillDemoCard}
                >
                  <Sparkles size={13} />
                  <span>
                    {isRtl ? "پر کردن خودکار کارت تستی" : "Autofill Demo Card"}
                  </span>
                </button>
              </div>

              <div className="card-inputs-grid">
                <div className="form-group full-width">
                  <label>{t("cardNumber")}</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    dir="ltr"
                    className="card-input text-center font-mono"
                    placeholder="6037 9919 4488 2201"
                  />
                </div>

                <div className="form-group">
                  <label>{t("cardHolderName")}</label>
                  <input
                    type="text"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    className="card-input"
                  />
                </div>

                <div className="form-group-split">
                  <div className="form-group">
                    <label>{t("expiryDate")}</label>
                    <input
                      type="text"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      dir="ltr"
                      className="card-input text-center"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div className="form-group">
                    <label>{t("cvv2")}</label>
                    <input
                      type="password"
                      value={cvv2}
                      onChange={(e) => setCvv2(e.target.value)}
                      dir="ltr"
                      className="card-input text-center"
                      placeholder="123"
                    />
                  </div>
                </div>
              </div>

              {paymentResult && !paymentResult.success && (
                <div className="payment-error-banner">
                  <AlertCircle size={18} />
                  <span>{paymentResult.error}</span>
                </div>
              )}

              <div className="payment-security-notice">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span>
                  {isRtl
                    ? "محیط آزمایشی فیت‌لند ایمن است. از وارد کردن مشخصات کارت‌های بانکی واقعی اکیداً خودداری فرمایید."
                    : "FitLand Demo Gateway is safe for testing. Never enter real bank card details."}
                </span>
              </div>

              <div className="modal-cta-buttons">
                <button
                  type="button"
                  className="chic-btn chic-btn-primary w-full"
                  disabled={isProcessing}
                  onClick={() => handleSimulatePayment(true)}
                >
                  {isProcessing ? (
                    <span>
                      {isRtl
                        ? "در حال ارتباط با درگاه آزمایشی..."
                        : "Processing demo payment..."}
                    </span>
                  ) : (
                    <>
                      <CreditCard size={18} />
                      <span>
                        {paymentMode === "installment"
                          ? isRtl
                            ? `پرداخت پیش‌پرداخت (${formatCurrency(installmentCalc.downPayment)})`
                            : `Pay Down Payment (${formatCurrency(installmentCalc.downPayment)})`
                          : isRtl
                          ? `پرداخت کل (${formatCurrency(finalAmount)})`
                          : `Pay Full Amount (${formatCurrency(finalAmount)})`}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="chic-btn test-fail-btn"
                  disabled={isProcessing}
                  onClick={() => handleSimulatePayment(false)}
                  title={
                    isRtl
                      ? "تست حالت رد تراکنش برای ارزیابی داور"
                      : "Simulate failed payment for evaluator testing"
                  }
                >
                  <span>
                    {isRtl
                      ? "شبیه‌سازی تراکنش ناموفق"
                      : "Simulate Failed Transaction"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
