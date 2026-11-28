import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { dataService } from "../../services/dataService";

export default function ClassDetailsPage() {
  const { id } = useParams();
  const { t, formatCurrency, formatNumber, isRtl } = useLanguage();
  const { user } = useAuth();

  const [cls, setCls] = useState(() => dataService.getClassById(id));
  const [notification, setNotification] = useState(null);

  if (!cls) {
    return (
      <div className="page-container text-center py-16">
        <h2>{isRtl ? "کلاس موردنظر یافت نشد." : "Class session not found."}</h2>
        <Link to="/classes" className="chic-btn chic-btn-primary mt-4">
          {isRtl ? "بازگشت به لیست کلاس‌ها" : "Back to Classes"}
        </Link>
      </div>
    );
  }

  const trainer = dataService.getTrainerById(cls.trainerId);
  const isFull = cls.reserved >= cls.capacity;
  const spotsLeft = cls.capacity - cls.reserved;

  const syllabusItems = isRtl
    ? [
        "گرم‌کردن پویا و فعال‌سازی مفاصل آسیب‌پذیر (۱۰ دقیقه)",
        "آموزش بیومکانیک و اجرای تکنیک صحیح حرکات پایه (۱۵ دقیقه)",
        "بخش اصلی با سیستم تمرینی فواصل پرشدت و وزنه (۲۵ دقیقه)",
        "سرد کردن، کشش ایستایی و تنفس دیافراگمی جهت ریکاوری سریع (۱۰ دقیقه)",
      ]
    : [
        "Dynamic warm-up and joint mobility activation (10 min)",
        "Biomechanics breakdown and core technique drills (15 min)",
        "Main high-intensity conditioning & strength block (25 min)",
        "Cool-down static stretching and recovery breathwork (10 min)",
      ];

  const handleBook = () => {
    if (!user) {
      setNotification({
        type: "error",
        message: isRtl
          ? "برای رزرو کلاس، لطفاً ابتدا وارد حساب کاربری خود شوید."
          : "Please log in to book a session.",
      });
      return;
    }

    const res = dataService.bookClass(
      user.id,
      user.name || (isRtl ? "ورزشکار فیت‌لند" : "FitLand Athlete"),
      cls.id
    );

    if (res.success) {
      setCls(dataService.getClassById(cls.id));
      setNotification({
        type: "success",
        message: isRtl
          ? `کلاس «${cls.title}» با موفقیت برای شما ثبت شد.`
          : `Session "${cls.titleEn || cls.title}" booked successfully.`,
      });
    } else {
      setNotification({
        type: "error",
        message: isRtl
          ? res.message
          : res.isCollision
          ? t("bookCollisionError")
          : t("bookFullError"),
      });
    }

    setTimeout(() => setNotification(null), 6000);
  };

  return (
    <div className="page-container class-details-page">
      <div className="back-link-wrapper">
        <Link to="/classes" className="back-link">
          {isRtl ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
          <span>{isRtl ? "بازگشت به همه کلاس‌ها" : "Back to All Classes"}</span>
        </Link>
      </div>

      {notification && (
        <div className={`notification-toast ${notification.type}`}>
          {notification.type === "success" ? (
            <CheckCircle2 size={20} className="shrink-0" />
          ) : (
            <AlertCircle size={20} className="shrink-0" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      <div className="class-details-layout">
        <div className="class-main-col">
          <span className="class-category-badge">
            {isRtl ? cls.category : cls.categoryEn || cls.category}
          </span>
          <h1 className="class-main-title">
            {isRtl ? cls.title : cls.titleEn || cls.title}
          </h1>
          <p className="class-main-desc">
            {isRtl ? cls.description : cls.descriptionEn || cls.description}
          </p>

          <div className="class-syllabus-box">
            <h3>
              {isRtl
                ? "اهداف و سرفصل‌های تمرینی این کلاس:"
                : "Session Syllabus & Training Goals:"}
            </h3>
            <ul className="bullet-list">
              {syllabusItems.map((it, idx) => (
                <li key={idx}>{it}</li>
              ))}
            </ul>
          </div>

          <div className="class-equipment-box">
            <h3>
              {isRtl ? "تجهیزات موردنیاز ورزشکار:" : "What to Bring:"}
            </h3>
            <p>
              {isRtl
                ? "کفش ورزشی سالنی تمیز، قمقمه آب، حوله شخصی و لباس ورزشی راحت. کلیه وزنه‌ها، کش‌ها و مت‌ها توسط باشگاه فیت‌لند تامین می‌شود."
                : "Clean indoor athletic shoes, water bottle, personal towel, and comfortable training wear. All weights, bands, and mats are provided by FitLand."}
            </p>
          </div>
        </div>

        <div className="class-sidebar-col">
          <div className="booking-summary-card">
            <div className="price-tag-big">
              <strong>{formatCurrency(cls.price)}</strong>
              <small>{isRtl ? "هزینه هر جلسه" : "Per session"}</small>
            </div>

            <div className="class-specs-list">
              <div className="spec-item">
                <CalendarDays size={18} />
                <div>
                  <small>{isRtl ? "تاریخ برگزاری" : "Session Date"}</small>
                  <strong>{cls.date}</strong>
                </div>
              </div>

              <div className="spec-item">
                <Clock size={18} />
                <div>
                  <small>{isRtl ? "ساعت و مدت" : "Time & Duration"}</small>
                  <strong>
                    {isRtl
                      ? `ساعت ${cls.time} (${cls.durationMinutes} دقیقه)`
                      : `${cls.time} (${cls.durationMinutes} min)`}
                  </strong>
                </div>
              </div>

              <div className="spec-item">
                <Users size={18} />
                <div>
                  <small>
                    {isRtl
                      ? `ظرفیت کلاس (${formatNumber(spotsLeft)} صندلی خالی)`
                      : `Capacity (${formatNumber(spotsLeft)} spots left)`}
                  </small>
                  <strong>
                    {formatNumber(cls.reserved)} {isRtl ? "از" : "of"}{" "}
                    {formatNumber(cls.capacity)} {isRtl ? "نفر" : "spots"}
                  </strong>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="chic-btn chic-btn-primary w-full mt-4"
              disabled={isFull}
              onClick={handleBook}
            >
              <span>
                {isFull ? (isRtl ? "تکمیل ظرفیت" : "Fully Booked") : t("bookClass")}
              </span>
            </button>

            <p className="booking-guarantee">
              {isRtl
                ? "✓ قابلیت لغو تا ۳ ساعت قبل از شروع جلسه بدون کسر هزینه"
                : "✓ Free cancellation up to 3 hours before session start"}
            </p>
          </div>

          {trainer && (
            <div className="trainer-mini-profile">
              <div
                className="trainer-mini-avatar"
                style={{ background: trainer.avatarBg }}
              >
                {(isRtl ? trainer.name : trainer.nameEn || trainer.name).charAt(0)}
              </div>
              <div className="trainer-mini-info">
                <strong>{isRtl ? trainer.name : trainer.nameEn || trainer.name}</strong>
                <span>{isRtl ? trainer.specialty : trainer.specialtyEn}</span>
                <small>
                  ★ {formatNumber(trainer.rating)} ({formatNumber(trainer.reviewsCount)}{" "}
                  {isRtl ? "نظر" : "reviews"})
                </small>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
