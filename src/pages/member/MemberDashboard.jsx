import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  CreditCard,
  Dumbbell,
  Target,
  Clock3,
  ArrowLeft,
  ArrowRight,
  Activity,
  UserRound,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { memberService } from "../../services/memberService";

function formatDate(date) {
  if (!date) return "—";

  const parts = date.split("-");
  if (parts.length !== 3) return date;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

function getMembershipDaysLeft(endDate) {
  if (!endDate) return 0;

  const end = new Date(`${endDate}T23:59:59`);
  const today = new Date();

  const difference = end.getTime() - today.getTime();

  return Math.max(0, Math.ceil(difference / (1000 * 60 * 60 * 24)));
}

function StatCard({ icon: Icon, label, value, description, color }) {
  return (
    <div className="member-stat-card">
      <div className={`member-stat-icon ${color}`}>
        <Icon size={22} />
      </div>

      <div className="member-stat-info">
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{description}</small>
      </div>
    </div>
  );
}

function StatusLabel({ status, isRtl }) {
  const statuses = {
    active: { label: isRtl ? "فعال" : "Active", className: "status-success" },
    paid: { label: isRtl ? "پرداخت‌شده" : "Paid", className: "status-success" },
    confirmed: { label: isRtl ? "تأییدشده" : "Confirmed", className: "status-success" },
    pending: { label: isRtl ? "در انتظار" : "Pending", className: "status-warning" },
    expired: { label: isRtl ? "منقضی‌شده" : "Expired", className: "status-danger" },
    cancelled: { label: isRtl ? "لغوشده" : "Cancelled", className: "status-danger" },
  };

  const current = statuses[status] || {
    label: isRtl ? "نامشخص" : "Unknown",
    className: "status-neutral",
  };

  return (
    <span className={`member-status ${current.className}`}>
      {current.label}
    </span>
  );
}

export default function MemberDashboard() {
  const { user } = useAuth();
  const { language, isRtl, formatNumber, formatCurrency } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const memberId = user?.id || "member-1";

  const memberData = useMemo(
    () => memberService.getMember(memberId, language),
    [memberId, language]
  );

  if (!memberData) {
    return (
      <div className="member-empty-state">
        <AlertCircle size={35} />
        <h2>{isRtl ? "اطلاعات عضو پیدا نشد" : "Member profile not found"}</h2>
        <p>
          {isRtl
            ? "اطلاعات حساب کاربری شما هنوز در سامانه ثبت نشده است."
            : "Your account profile has not been registered in the system yet."}
        </p>
      </div>
    );
  }

  const { profile, membership, payments, bookings, activities } = memberData;

  const daysLeft = getMembershipDaysLeft(membership?.endDate);

  const upcomingBookings = [...bookings]
    .filter((booking) => booking.status !== "cancelled")
    .sort((a, b) => {
      return `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);
    })
    .slice(0, 3);

  const pendingPayments = payments.filter(
    (payment) => payment.status === "pending"
  );

  const paidPayments = payments.filter(
    (payment) => payment.status === "paid"
  );

  return (
    <div className="member-dashboard">
      <div className="member-welcome">
        <div>
          <span className="member-eyebrow">
            {isRtl ? "پنل کاربری فیت‌لند" : "FitLand Member Portal"}
          </span>

          <h1>
            {isRtl
              ? `سلام ${profile.fullName}، خوش اومدی!`
              : `Welcome back, ${profile.fullName}!`}
          </h1>

          <p>
            {isRtl
              ? "اینجا می‌تونی وضعیت اشتراک، برنامه‌ها و روند فعالیتت رو دنبال کنی."
              : "Track your active membership, workout schedules, bookings, and progress here."}
          </p>
        </div>

        <div className="member-welcome-icon">
          <Dumbbell size={34} />
        </div>
      </div>

      <div className="member-stats-grid">
        <StatCard
          icon={CalendarDays}
          label={isRtl ? "روزهای باقی‌مانده اشتراک" : "Membership Days Left"}
          value={isRtl ? `${formatNumber(daysLeft)} روز` : `${formatNumber(daysLeft)} days`}
          description={isRtl ? "بر اساس تاریخ پایان اشتراک" : "Based on plan expiry date"}
          color="orange"
        />

        <StatCard
          icon={Dumbbell}
          label={isRtl ? "رزروهای ثبت‌شده" : "Registered Bookings"}
          value={formatNumber(bookings.length)}
          description={isRtl ? "تمام رزروهای ثبت‌شده" : "Total booked sessions"}
          color="purple"
        />

        <StatCard
          icon={CreditCard}
          label={isRtl ? "پرداخت‌های انجام‌شده" : "Completed Payments"}
          value={formatNumber(paidPayments.length)}
          description={isRtl ? "تراکنش‌های آزمایشی موفق" : "Successful demo transactions"}
          color="green"
        />

        <StatCard
          icon={Clock3}
          label={isRtl ? "اقساط در انتظار" : "Pending Installments"}
          value={formatNumber(pendingPayments.length)}
          description={isRtl ? "اقساط پرداخت‌نشده" : "Upcoming unpaid installments"}
          color="blue"
        />
      </div>

      <div className="member-dashboard-grid">
        <section className="member-panel-card">
          <div className="member-panel-header">
            <div>
              <h2>{isRtl ? "وضعیت اشتراک" : "Membership Status"}</h2>
              <p>{isRtl ? "اطلاعات طرح فعلی شما" : "Your current active plan details"}</p>
            </div>

            <StatusLabel status={membership.status} isRtl={isRtl} />
          </div>

          <div className="membership-details">
            <div>
              <span>{isRtl ? "نام طرح" : "Plan Name"}</span>
              <strong>{membership.planName}</strong>
            </div>

            <div>
              <span>{isRtl ? "تاریخ شروع" : "Start Date"}</span>
              <strong>{formatDate(membership.startDate)}</strong>
            </div>

            <div>
              <span>{isRtl ? "تاریخ پایان" : "End Date"}</span>
              <strong>{formatDate(membership.endDate)}</strong>
            </div>

            <div>
              <span>{isRtl ? "مبلغ کل" : "Total Price"}</span>
              <strong>{formatCurrency(membership.price)}</strong>
            </div>
          </div>

          <Link to="/plans" className="member-panel-link">
            {isRtl ? "مشاهده طرح‌های اشتراک" : "Explore Membership Plans"}
            <ArrowIcon size={17} />
          </Link>
        </section>

        <section className="member-panel-card">
          <div className="member-panel-header">
            <div>
              <h2>{isRtl ? "هدف ورزشی من" : "My Fitness Goal"}</h2>
              <p>{isRtl ? "هدف ثبت‌شده در پروفایل" : "Saved in your athlete profile"}</p>
            </div>

            <Target size={23} className="member-orange-icon" />
          </div>

          <div className="member-goal">
            <div className="member-goal-icon">
              <Activity size={28} />
            </div>

            <strong>
              {profile.goal ||
                (isRtl ? "هنوز هدفی ثبت نشده است." : "No fitness goal set yet.")}
            </strong>

            <span>
              {isRtl
                ? "برای مشاهده روند پیشرفت، اندازه‌های بدن خود را ثبت کن."
                : "Log your body measurements regularly to monitor your progress over time."}
            </span>
          </div>

          <Link to="/member/profile" className="member-panel-link">
            {isRtl ? "تکمیل اطلاعات شخصی" : "Update Personal Profile"}
            <ArrowIcon size={17} />
          </Link>
        </section>
      </div>

      <div className="member-dashboard-grid">
        <section className="member-panel-card">
          <div className="member-panel-header">
            <div>
              <h2>{isRtl ? "جلسات آینده" : "Upcoming Sessions"}</h2>
              <p>{isRtl ? "رزروهای ثبت‌شده شما" : "Your scheduled class bookings"}</p>
            </div>

            <CalendarDays size={23} className="member-orange-icon" />
          </div>

          {upcomingBookings.length > 0 ? (
            <div className="member-booking-list">
              {upcomingBookings.map((booking) => (
                <div className="member-booking-item" key={booking.id}>
                  <div className="member-booking-date">
                    <strong>{formatDate(booking.date)}</strong>
                    <span>{booking.time}</span>
                  </div>

                  <div className="member-booking-info">
                    <strong>{booking.title}</strong>
                    <span>
                      {isRtl
                        ? `مربی: ${booking.trainerName}`
                        : `Coach: ${booking.trainerName}`}
                    </span>
                  </div>

                  <StatusLabel status={booking.status} isRtl={isRtl} />
                </div>
              ))}
            </div>
          ) : (
            <div className="member-empty-message">
              {isRtl
                ? "هنوز جلسه‌ای رزرو نکرده‌ای."
                : "You have no upcoming class reservations yet."}
            </div>
          )}

          <Link to="/member/bookings" className="member-panel-link">
            {isRtl ? "مشاهده همه رزروها" : "View All Bookings"}
            <ArrowIcon size={17} />
          </Link>
        </section>

        <section className="member-panel-card">
          <div className="member-panel-header">
            <div>
              <h2>{isRtl ? "فعالیت‌های اخیر" : "Recent Activity"}</h2>
              <p>{isRtl ? "آخرین تغییرات حساب کاربری" : "Latest updates on your account"}</p>
            </div>

            <Activity size={23} className="member-orange-icon" />
          </div>

          <div className="member-activity-list">
            {activities.slice(0, 4).map((activity) => (
              <div className="member-activity-item" key={activity.id}>
                <div className="member-activity-icon">
                  <CheckCircle2 size={17} />
                </div>

                <div>
                  <strong>{activity.title}</strong>
                  <p>{activity.description}</p>
                  <small>{formatDate(activity.date)}</small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="member-panel-card member-payment-card">
        <div className="member-panel-header">
          <div>
            <h2>{isRtl ? "آخرین پرداخت‌ها" : "Recent Payments"}</h2>
            <p>{isRtl ? "وضعیت پرداخت‌های ثبت‌شده" : "Status of recorded transactions"}</p>
          </div>

          <CreditCard size={23} className="member-orange-icon" />
        </div>

        {payments.length > 0 ? (
          <div className="member-table-wrapper">
            <table className="member-table">
              <thead>
                <tr>
                  <th>{isRtl ? "عنوان" : "Title"}</th>
                  <th>{isRtl ? "مبلغ" : "Amount"}</th>
                  <th>{isRtl ? "تاریخ" : "Date"}</th>
                  <th>{isRtl ? "روش" : "Method"}</th>
                  <th>{isRtl ? "وضعیت" : "Status"}</th>
                </tr>
              </thead>

              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td>{payment.title}</td>
                    <td>{formatCurrency(payment.amount)}</td>
                    <td>{formatDate(payment.date)}</td>
                    <td>{payment.method}</td>
                    <td>
                      <StatusLabel status={payment.status} isRtl={isRtl} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="member-empty-message">
            {isRtl ? "هنوز پرداختی ثبت نشده است." : "No payments recorded yet."}
          </div>
        )}
      </section>

      <div className="member-dashboard-footer">
        <UserRound size={17} />
        <span>
          {isRtl
            ? "اطلاعات این نسخه از سامانه در مرورگر شما ذخیره می‌شود و داده‌های اولیه جنبه آزمایشی دارند."
            : "This demo version stores data locally in your browser; initial records are sample data for evaluation."}
        </span>
      </div>
    </div>
  );
}