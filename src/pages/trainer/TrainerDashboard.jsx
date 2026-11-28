import {
  Users,
  CalendarDays,
  ClipboardList,
  Star,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function TrainerDashboard() {
  const { isRtl, formatNumber } = useLanguage();

  const stats = [
    {
      title: isRtl ? "اعضای تحت نظر" : "Assigned Members",
      value: isRtl ? `${formatNumber(18)} نفر` : `${formatNumber(18)} athletes`,
      icon: Users,
    },
    {
      title: isRtl ? "جلسات امروز" : "Today's Sessions",
      value: isRtl ? `${formatNumber(5)} جلسه` : `${formatNumber(5)} sessions`,
      icon: CalendarDays,
    },
    {
      title: isRtl ? "برنامه‌های فعال" : "Active Plans",
      value: isRtl ? `${formatNumber(12)} برنامه` : `${formatNumber(12)} plans`,
      icon: ClipboardList,
    },
    {
      title: isRtl ? "امتیاز مربی" : "Coach Rating",
      value: isRtl ? "۴.۹ از ۵" : "4.9 / 5",
      icon: Star,
    },
  ];

  const tasks = isRtl
    ? [
        "بررسی وضعیت اعضای تحت نظر",
        "به‌روزرسانی برنامه‌های تمرینی",
        "بررسی رزروهای جلسات",
        "پیگیری اعضای بدون فعالیت ثبت‌شده در سیستم",
        "بررسی گزارش ماهانه عملکرد",
      ]
    : [
        "Review assigned athletes' progress and body measurements",
        "Update personalized workout and nutrition plans",
        "Check upcoming session bookings and attendance",
        "Follow up with inactive members needing motivation",
        "Review monthly coaching performance analytics",
      ];

  return (
    <div>
      <div className="dashboard-welcome">
        <h2>{isRtl ? "پنل مربی" : "Coach Dashboard"}</h2>
        <p>
          {isRtl
            ? "وضعیت اعضا و فعالیت‌های مربیگری خود را بررسی کن."
            : "Monitor your athletes, workout plans, and daily coaching schedule."}
        </p>
      </div>

      <div className="dashboard-stats">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <article className="stat-card" key={index}>
              <div className="stat-icon">
                <Icon size={23} />
              </div>
              <span>{item.title}</span>
              <strong>{item.value}</strong>
            </article>
          );
        })}
      </div>

      <div className="dashboard-panel">
        <h3>{isRtl ? "وظایف مربی" : "Coaching Priorities"}</h3>
        <ul className="activity-list">
          {tasks.map((task, idx) => (
            <li key={idx}>{task}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TrainerDashboard;
