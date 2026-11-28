
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileBarChart,
  Users,
  Activity,
  CalendarCheck,
  AlertTriangle,
  Download,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { trainerService } from "../../services/trainerService";

const monthNamesFa = [
  "فروردین", "اردیبهشت", "خرداد", "تیر",
  "مرداد", "شهریور", "مهر", "آبان",
  "آذر", "دی", "بهمن", "اسفند",
];

const monthNamesEn = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

export default function TrainerReports() {
  const { user } = useAuth();
  const { language, isRtl, formatNumber } = useLanguage();
  const trainerId = user?.id || "trainer-1";

  const [year, setYear] = useState(() => new Date().getFullYear());
  const [month, setMonth] = useState(() => new Date().getMonth() + 1);

  const report = useMemo(
    () => trainerService.getMonthlyReport(trainerId, year, month, language),
    [trainerId, year, month, language]
  );

  const monthNames = isRtl ? monthNamesFa : monthNamesEn;

  function downloadCSV() {
    const headers = isRtl
      ? ["نام عضو", "تعداد حرکت تکمیل‌شده", "تعداد رزرو", "وضعیت فعالیت"]
      : ["Member Name", "Completed Exercises", "Bookings", "Activity Status"];

    const rows = [
      headers,
      ...report.members.map((member) => [
        member.memberName,
        member.completedExercises,
        member.bookings,
        member.hasActivity
          ? isRtl
            ? "دارای فعالیت ثبت‌شده"
            : "Recorded Activity"
          : isRtl
          ? "بدون فعالیت ثبت‌شده"
          : "No Recorded Activity",
      ]),
    ];

    const csv =
      "\uFEFF" +
      rows
        .map((row) =>
          row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")
        )
        .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `fitland-trainer-report-${year}-${month}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="trainer-page">
      <div className="trainer-page-heading">
        <div>
          <span>MONTHLY PERFORMANCE</span>
          <h1>{isRtl ? "گزارش عملکرد اعضا" : "Member Performance Reports"}</h1>
          <p>
            {isRtl
              ? "بررسی وضعیت فعالیت اعضای اختصاص‌یافته به شما"
              : "Review monthly activity and engagement of your assigned members"}
          </p>
        </div>

        <div className="trainer-heading-icon">
          <FileBarChart />
        </div>
      </div>

      <article className="trainer-panel-card">
        <div className="trainer-report-filters">
          <label>
            {isRtl ? "سال میلادی" : "Year"}
            <select
              value={year}
              onChange={(event) => setYear(Number(event.target.value))}
            >
              {[2025, 2026, 2027, 2028].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            {isRtl ? "ماه" : "Month"}
            <select
              value={month}
              onChange={(event) => setMonth(Number(event.target.value))}
            >
              {Array.from({ length: 12 }, (_, index) => index + 1).map(
                (item) => (
                  <option key={item} value={item}>
                    {monthNames[item - 1]} ({item})
                  </option>
                )
              )}
            </select>
          </label>

          <button
            className="trainer-secondary-button"
            onClick={downloadCSV}
            type="button"
          >
            <Download size={16} />
            {isRtl ? "خروجی CSV" : "Export CSV"}
          </button>
        </div>
      </article>

      <div className="trainer-summary-grid">
        <div className="trainer-summary-card">
          <Users />
          <span>{isRtl ? "کل اعضا" : "Total Members"}</span>
          <strong>{formatNumber(report.totalMembers)}</strong>
        </div>

        <div className="trainer-summary-card">
          <Activity />
          <span>{isRtl ? "دارای فعالیت ثبت‌شده" : "With Recorded Activity"}</span>
          <strong>{formatNumber(report.activeMembers)}</strong>
        </div>

        <div className="trainer-summary-card warning">
          <AlertTriangle />
          <span>{isRtl ? "بدون فعالیت ثبت‌شده" : "No Recorded Activity"}</span>
          <strong>{formatNumber(report.inactiveMembers)}</strong>
        </div>

        <div className="trainer-summary-card">
          <CalendarCheck />
          <span>{isRtl ? "تعداد رزروهای ماه" : "Monthly Bookings"}</span>
          <strong>{formatNumber(report.totalBookings)}</strong>
        </div>
      </div>

      <article className="trainer-panel-card">
        <div className="trainer-panel-heading">
          <FileBarChart />
          <h2>{isRtl ? "جزئیات عملکرد اعضا" : "Member Activity Breakdown"}</h2>
        </div>

        <div className="trainer-report-table-wrapper">
          <table className="trainer-report-table">
            <thead>
              <tr>
                <th>{isRtl ? "نام عضو" : "Member Name"}</th>
                <th>{isRtl ? "حرکات تکمیل‌شده" : "Completed Exercises"}</th>
                <th>{isRtl ? "رزروها" : "Bookings"}</th>
                <th>{isRtl ? "وضعیت فعالیت" : "Activity Status"}</th>
                <th>{isRtl ? "اقدام" : "Action"}</th>
              </tr>
            </thead>

            <tbody>
              {report.members.length === 0 ? (
                <tr>
                  <td colSpan="5">
                    {isRtl
                      ? "عضوی برای گزارش وجود ندارد."
                      : "No members available for this report."}
                  </td>
                </tr>
              ) : (
                report.members.map((member) => (
                  <tr key={member.memberId}>
                    <td>{member.memberName}</td>
                    <td>{formatNumber(member.completedExercises)}</td>
                    <td>{formatNumber(member.bookings)}</td>
                    <td>
                      <span
                        className={
                          member.hasActivity
                            ? "trainer-report-active"
                            : "trainer-report-inactive"
                        }
                      >
                        {member.hasActivity
                          ? isRtl
                            ? "دارای فعالیت ثبت‌شده"
                            : "Recorded Activity"
                          : isRtl
                          ? "بدون فعالیت ثبت‌شده"
                          : "No Recorded Activity"}
                      </span>
                    </td>
                    <td>
                      <Link to={`/trainer/members/${member.memberId}`}>
                        {isRtl ? "مشاهده پرونده" : "View Profile"}
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </article>

      <div className="trainer-report-disclaimer">
        <AlertTriangle size={18} />
        <p>
          {isRtl
            ? "«بدون فعالیت ثبت‌شده» به معنی عدم حضور قطعی در باشگاه نیست؛ فقط نشان می‌دهد در داده‌های قابل مشاهده سامانه برای این بازه فعالیتی ثبت نشده است."
            : '"No Recorded Activity" does not guarantee gym absence; it only indicates that no system activity was logged during the selected period.'}
        </p>
      </div>
    </section>
  );
}
