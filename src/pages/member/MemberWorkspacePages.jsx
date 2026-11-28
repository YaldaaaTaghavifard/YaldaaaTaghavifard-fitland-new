
import { useState } from "react";
import {
  CalendarDays,
  CreditCard,
  Activity,
  ShoppingBag,
  Crown,
  CheckCircle2,
  Dumbbell,
  Clock,
  Printer,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { dataService } from "../../services/dataService";

function PageHeader({ title, description, icon: Icon }) {
  return (
    <div className="workspace-header">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {Icon && <Icon size={30} />}
    </div>
  );
}

function EmptyState({ message }) {
  return (
    <div className="workspace-empty">
      <Dumbbell size={32} />
      <p>{message}</p>
    </div>
  );
}

export function MemberBookings() {
  const { user } = useAuth();
  const { t, isRtl } = useLanguage();
  const [bookings, setBookings] = useState(() => dataService.getBookings());
  const classes = dataService.getClasses();

  const userBookings = bookings.filter((b) => b.memberId === (user?.id || "member-1"));

  const getLocalizedBooking = (booking) => {
    if (isRtl) {
      return {
        title: booking.classTitle,
        trainer: booking.trainerName,
      };
    }
    const matchedClass = classes.find((c) => c.id === booking.classId);
    const trainerMap = {
      "سارا محمدی": "Sara Mohammadi",
      "مریم احمدی": "Maryam Ahmadi",
      "نگار رضایی": "Negar Rezaei",
      "امیر کاظمی": "Amir Kazemi",
    };
    return {
      title: booking.classTitleEn || matchedClass?.titleEn || booking.classTitle,
      trainer:
        booking.trainerNameEn ||
        matchedClass?.trainerNameEn ||
        trainerMap[booking.trainerName] ||
        booking.trainerName,
    };
  };

  const cancelBooking = (id) => {
    dataService.cancelBooking(id);
    setBookings(dataService.getBookings());
  };

  return (
    <div className="workspace-page">
      <PageHeader
        title={t("myBookings")}
        description={isRtl ? "مشاهده، پیگیری و مدیریت جلسات کلاسی رزرو شده" : "View, track and manage your booked class sessions"}
        icon={CalendarDays}
      />

      {userBookings.length === 0 ? (
        <EmptyState message={isRtl ? "هنوز رزروی ثبت نکرده‌اید. از صفحه کلاس‌ها جلسه رزرو کنید." : "No bookings yet. Visit the Classes page to reserve a spot."} />
      ) : (
        <div className="workspace-list">
          {userBookings.map((booking) => {
            const localized = getLocalizedBooking(booking);
            return (
            <div className="workspace-card" key={booking.id}>
              <div>
                <h3>{localized.title}</h3>
                <p>{isRtl ? `مربی: ${localized.trainer}` : `Trainer: ${localized.trainer}`}</p>
                <p>
                  <Clock size={14} style={{ display: "inline", verticalAlign: "middle", marginInlineEnd: 4 }} />
                  {booking.date} - {isRtl ? `ساعت ${booking.time}` : `Time ${booking.time}`}
                </p>
              </div>

              <div className="workspace-actions">
                <span className={`status ${booking.status}`}>
                  {booking.status === "confirmed" && (isRtl ? "تأیید شده" : "Confirmed")}
                  {booking.status === "pending" && (isRtl ? "در انتظار" : "Pending")}
                  {booking.status === "cancelled" && (isRtl ? "لغو شده" : "Cancelled")}
                </span>

                {booking.status !== "cancelled" && (
                  <button
                    className="workspace-button danger"
                    onClick={() => cancelBooking(booking.id)}
                  >
                    {isRtl ? "لغو رزرو" : "Cancel"}
                  </button>
                )}
              </div>
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function MemberPayments() {
  const { user } = useAuth();
  const { t, isRtl, formatCurrency, formatNumber } = useLanguage();
  const [invoices, setInvoices] = useState(() => dataService.getInvoices());

  const userInvoices = invoices.filter((inv) => inv.memberId === (user?.id || "member-1"));

  const handlePayInstallment = (invoiceId, installmentId) => {
    const res = dataService.payInstallment(invoiceId, installmentId);
    if (res.success) {
      setInvoices(dataService.getInvoices());
    }
  };

  return (
    <div className="workspace-page">
      <PageHeader
        title={t("myPayments")}
        description={isRtl ? "تاریخچه پرداخت‌ها، فاکتورهای اقساطی و سررسیدها" : "Payment history, installment schedules and due dates"}
        icon={CreditCard}
      />

      {userInvoices.length === 0 ? (
        <EmptyState message={isRtl ? "هنوز فاکتور یا پرداختی ثبت نشده است." : "No invoices or payments registered yet."} />
      ) : (
        <div className="workspace-list">
          {userInvoices.map((inv) => (
            <div className="workspace-card" key={inv.id} style={{ flexDirection: "column", alignItems: "stretch", gap: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 16 }}>{isRtl ? inv.title : inv.titleEn || inv.title}</h3>
                  <small style={{ color: "var(--text-secondary)" }}>
                    {t("invoiceNumber")}: {inv.id} | {inv.date}
                  </small>
                </div>
                <div style={{ textAlign: isRtl ? "left" : "right" }}>
                  <strong style={{ fontSize: 16, color: "var(--primary)" }}>{formatCurrency(inv.totalAmount)}</strong>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>
                    {isRtl ? `پیش‌پرداخت: ${formatCurrency(inv.downPayment)}` : `Down Payment: ${formatCurrency(inv.downPayment)}`}
                  </div>
                </div>
              </div>

              {inv.installments && inv.installments.length > 0 && (
                <div style={{ background: "var(--surface-secondary)", padding: "12px 16px", borderRadius: 12 }}>
                  <strong style={{ fontSize: 13, display: "block", marginBottom: 8 }}>
                    {t("installmentsSchedule")} ({formatNumber(inv.installments.length)} {isRtl ? "قسط" : "installments"}):
                  </strong>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {inv.installments.map((inst) => (
                      <div
                        key={inst.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          fontSize: 12.5,
                          padding: "6px 0",
                          borderBottom: "1px dashed var(--border-color)",
                        }}
                      >
                        <span>{isRtl ? `قسط ${inst.number}` : `Installment ${inst.number}`} ({inst.dueDate})</span>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <strong>{formatCurrency(inst.amount)}</strong>
                          <span className={`status-pill ${inst.status}`}>
                            {inst.status === "paid" ? (isRtl ? "پرداخت شده ✓" : "Paid ✓") : (isRtl ? "در انتظار سررسید" : "Pending")}
                          </span>
                          {inst.status === "pending" && (
                            <button
                              type="button"
                              className="chic-btn chic-btn-primary btn-sm"
                              style={{ padding: "4px 10px", fontSize: 11 }}
                              onClick={() => handlePayInstallment(inv.id, inst.id)}
                            >
                              {isRtl ? "پرداخت قسط" : "Pay"}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "var(--text-secondary)" }}>
                <span>{isRtl ? `مانده بدهی: ${formatCurrency(inv.remainingDebt)}` : `Remaining: ${formatCurrency(inv.remainingDebt)}`}</span>
                <button
                  type="button"
                  style={{ background: "transparent", border: "none", color: "var(--primary)", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4, fontWeight: 700 }}
                  onClick={() => window.print()}
                >
                  <Printer size={14} />
                  <span>{t("printInvoice")}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="workspace-notice">
        {t("paymentNotice")}
      </p>
    </div>
  );
}

export function MemberProgress() {
  const { isRtl, formatNumber } = useLanguage();

  return (
    <div className="workspace-page">
      <PageHeader
        title={isRtl ? "پیشرفت ورزشی" : "Fitness Progress"}
        description={
          isRtl
            ? "مرور وضعیت و روند پیشرفت شما"
            : "Review your workout milestones and progress trends"
        }
        icon={Activity}
      />

      <div className="workspace-stats">
        <div className="workspace-card">
          <Activity size={24} />
          <h3>{isRtl ? `${formatNumber(4)} جلسه` : `${formatNumber(4)} Sessions`}</h3>
          <p>{isRtl ? "تمرین تکمیل‌شده" : "Completed Workouts"}</p>
        </div>

        <div className="workspace-card">
          <Dumbbell size={24} />
          <h3>{isRtl ? `${formatNumber(12)} ساعت` : `${formatNumber(12)} Hours`}</h3>
          <p>{isRtl ? "زمان تمرین" : "Active Training Time"}</p>
        </div>
      </div>

      <EmptyState
        message={
          isRtl
            ? "برای نمایش نمودار پیشرفت، ابتدا باید اطلاعات اندازه‌گیری ثبت شود."
            : "Log your body measurements first to display your progress charts."
        }
      />
    </div>
  );
}

export function MemberOrders() {
  const { isRtl } = useLanguage();

  return (
    <div className="workspace-page">
      <PageHeader
        title={isRtl ? "سفارش‌های من" : "My Orders"}
        description={
          isRtl
            ? "پیگیری سفارش‌های فروشگاه فیت‌لند"
            : "Track your FitLand store purchases and deliveries"
        }
        icon={ShoppingBag}
      />

      <EmptyState
        message={
          isRtl
            ? "هنوز سفارشی ثبت نکرده‌اید."
            : "You haven't placed any store orders yet."
        }
      />
    </div>
  );
}

export function MemberMembership() {
  const { isRtl } = useLanguage();

  return (
    <div className="workspace-page">
      <PageHeader
        title={isRtl ? "اشتراک من" : "My Membership"}
        description={
          isRtl
            ? "مشاهده وضعیت و جزئیات عضویت"
            : "View your active subscription status and billing details"
        }
        icon={Crown}
      />

      <div className="workspace-card">
        <div>
          <h3>{isRtl ? "اشتراک سه‌ماهه" : "3-Month Membership Plan"}</h3>
          <p>
            {isRtl
              ? "وضعیت: فعال (داده نمایشی)"
              : "Status: Active (Demo Data)"}
          </p>
          <p>
            {isRtl
              ? "تاریخ پایان: ۱۴۰۵/۱۱/۰۱"
              : "Expiration Date: 2027-01-21"}
          </p>
        </div>
        <CheckCircle2 size={28} />
      </div>
    </div>
  );
}
