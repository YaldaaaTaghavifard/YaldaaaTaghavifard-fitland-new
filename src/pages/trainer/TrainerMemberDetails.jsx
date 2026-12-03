
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  UserRound,
  Dumbbell,
  CalendarDays,
  Activity,
  ClipboardList,
  Plus,
  CheckCircle2,
  ClipboardCheck,
  XCircle,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { trainerService } from "../../services/trainerService";

export default function TrainerMemberDetails() {
  const { memberId } = useParams();
  const { user } = useAuth();
  const { language, isRtl, formatNumber } = useLanguage();
  const trainerId = user?.id || "trainer-1";

  const [member, setMember] = useState(null);
  const [followUps, setFollowUps] = useState([]);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const refresh = useCallback(() => {
    const assigned = trainerService.getAssignedMembers(trainerId, language);
    setMember(assigned.find((item) => item.id === memberId) || null);
    setFollowUps(
      trainerService
        .getFollowUps(trainerId, language)
        .filter((item) => item.memberId === memberId)
    );
  }, [trainerId, memberId, language]);

  useEffect(() => {
    refresh();
    window.addEventListener("fitland_data_change", refresh);
    return () => window.removeEventListener("fitland_data_change", refresh);
  }, [refresh]);

  function addNote(event) {
    event.preventDefault();
    setError("");

    if (!title.trim() || !note.trim()) {
      setError(
        isRtl
          ? "عنوان و متن یادداشت را وارد کنید."
          : "Please enter both a follow-up title and note."
      );
      return;
    }

    trainerService.addFollowUp(trainerId, {
      memberId,
      title: title.trim(),
      note: note.trim(),
      date: new Date().toISOString().slice(0, 10),
    });

    setTitle("");
    setNote("");
    refresh();
  }

  function completeFollowUp(id) {
    trainerService.updateFollowUp(trainerId, id, "completed");
    refresh();
  }

  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  if (!member) {
    return (
      <div className="trainer-empty">
        <h2>{isRtl ? "پرونده عضو پیدا نشد" : "Member Profile Not Found"}</h2>
        <p>
          {isRtl
            ? "ممکن است این عضو به حساب مربی اختصاص داده نشده باشد."
            : "This member may not be assigned to your trainer account."}
        </p>
        <Link to="/trainer/members">
          {isRtl ? "بازگشت به اعضا" : "Back to Members"}
        </Link>
      </div>
    );
  }

  const activeBookings = member.bookings.filter(
    (item) => item.status === "confirmed"
  );
  const perfLogs = member.exercisePerformances || [];

  return (
    <section className="trainer-page">
      <Link className="trainer-back-link" to="/trainer/members">
        <BackArrow size={17} />
        {isRtl ? "بازگشت به فهرست اعضا" : "Back to Members List"}
      </Link>

      <div className="trainer-member-profile">
        <div className="trainer-member-avatar large">
          <UserRound size={32} />
        </div>

        <div>
          <span>{isRtl ? "پرونده عضو" : "Member Profile"}</span>
          <h1>{member.name}</h1>
          <p>
            {member.email} {isRtl ? "ـ" : "—"} {member.phone || (isRtl ? "شماره ثبت نشده" : "No phone registered")}
          </p>
        </div>
      </div>

      <div className="trainer-summary-grid">
        <div className="trainer-summary-card">
          <Dumbbell />
          <span>{isRtl ? "گزارش‌های عملکرد حرکت" : "Logged Exercise Sets"}</span>
          <strong>{formatNumber(perfLogs.length)}</strong>
        </div>

        <div className="trainer-summary-card">
          <CalendarDays />
          <span>{isRtl ? "رزرو فعال" : "Active Bookings"}</span>
          <strong>{formatNumber(activeBookings.length)}</strong>
        </div>

        <div className="trainer-summary-card">
          <Activity />
          <span>{isRtl ? "برنامه تمرینی" : "Training Plan"}</span>
          <strong>
            {member.trainingPlan
              ? isRtl
                ? "فعال"
                : "Active"
              : isRtl
              ? "ندارد"
              : "None"}
          </strong>
        </div>
      </div>

      <div className="trainer-detail-grid">
        <article className="trainer-panel-card">
          <div className="trainer-panel-heading">
            <Dumbbell />
            <h2>{isRtl ? "برنامه تمرینی فعلی" : "Current Training Plan"}</h2>
          </div>

          {member.trainingPlan ? (
            <>
              <h3>{member.trainingPlan.title}</h3>
              <p>
                {isRtl ? "مربی: " : "Coach: "}
                {member.trainingPlan.trainer}
              </p>
              <p>
                {isRtl ? "تعداد روزهای تمرین: " : "Training Days: "}
                {formatNumber(member.trainingPlan.days?.length || 0)}
              </p>
            </>
          ) : (
            <p>
              {isRtl
                ? "برای این عضو هنوز برنامه تمرینی ثبت نشده است."
                : "No training plan has been assigned to this member yet."}
            </p>
          )}

          <Link
            className="trainer-action-link"
            to={`/trainer/members/${member.id}/training`}
          >
            {isRtl ? "ویرایش و افزودن حرکت از کتابخانه" : "Edit Plan via Exercise Library"}
          </Link>
        </article>

        <article className="trainer-panel-card">
          <div className="trainer-panel-heading">
            <Activity />
            <h2>{isRtl ? "برنامه تغذیه فعلی" : "Current Nutrition Plan"}</h2>
          </div>

          {member.nutritionPlan ? (
            <>
              <h3>{member.nutritionPlan.title}</h3>
              <p>
                {isRtl ? "تنظیم‌کننده: " : "Prepared by: "}
                {member.nutritionPlan.trainer}
              </p>
              <p>
                {isRtl ? "تعداد وعده‌ها: " : "Daily Meals: "}
                {formatNumber(member.nutritionPlan.meals?.length || 0)}
              </p>
            </>
          ) : (
            <p>
              {isRtl
                ? "برای این عضو هنوز برنامه تغذیه ثبت نشده است."
                : "No nutrition plan has been assigned to this member yet."}
            </p>
          )}

          <Link
            className="trainer-action-link"
            to={`/trainer/members/${member.id}/nutrition`}
          >
            {isRtl ? "ویرایش برنامه تغذیه" : "Edit Nutrition Plan"}
          </Link>
        </article>
      </div>

      {/* Athlete Recorded Exercise Performances */}
      <article className="trainer-panel-card">
        <div className="trainer-panel-heading">
          <ClipboardCheck />
          <h2>
            {isRtl
              ? "گزارش عملکرد ثبت‌شده ورزشکار"
              : "Athlete Recorded Workout Performances"}
          </h2>
        </div>

        {perfLogs.length === 0 ? (
          <p>
            {isRtl
              ? "هنوز هیچ گزارش عملکردی توسط این ورزشکار ثبت نشده است."
              : "No exercise performances have been logged by this athlete yet."}
          </p>
        ) : (
          <div className="trainer-simple-list">
            {perfLogs.map((log) => (
              <div className="trainer-simple-row exlib-trainer-perf-row" key={log.id}>
                <div>
                  <strong>
                    {isRtl
                      ? log.exerciseNameFa || log.exerciseNameEn
                      : log.exerciseNameEn || log.exerciseNameFa}
                  </strong>
                  <span>
                    {log.completedAt} ·{" "}
                    {isRtl
                      ? `${formatNumber(log.actualSets)} ست × ${log.actualReps} تکرار`
                      : `${formatNumber(log.actualSets)} sets × ${log.actualReps} reps`}
                    {log.actualWeight > 0 &&
                      (isRtl
                        ? ` · وزنه: ${formatNumber(log.actualWeight)} kg`
                        : ` · Weight: ${formatNumber(log.actualWeight)} kg`)}
                    {log.duration ? ` · ${log.duration}` : ""}
                  </span>
                  {log.note && (
                    <small className="exlib-trainer-perf-note">
                      {isRtl ? "یادداشت ورزشکار: " : "Note: "}
                      {log.note}
                    </small>
                  )}
                </div>

                <span
                  className={`exlib-perf-pill ${
                    log.status === "completed" ? "is-done" : "is-skipped"
                  }`}
                >
                  {log.status === "completed" ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <XCircle size={14} />
                  )}
                  <span>
                    {log.status === "completed"
                      ? isRtl
                        ? "انجام شد"
                        : "Completed"
                      : isRtl
                      ? "انجام نشد"
                      : "Not Completed"}
                  </span>
                </span>
              </div>
            ))}
          </div>
        )}
      </article>

      <article className="trainer-panel-card">
        <div className="trainer-panel-heading">
          <CalendarDays />
          <h2>{isRtl ? "رزروهای عضو" : "Member Bookings"}</h2>
        </div>

        {member.bookings.length === 0 ? (
          <p>
            {isRtl
              ? "رزروی برای این عضو ثبت نشده است."
              : "No bookings registered for this member."}
          </p>
        ) : (
          <div className="trainer-simple-list">
            {member.bookings.map((booking) => (
              <div className="trainer-simple-row" key={booking.id}>
                <div>
                  <strong>{booking.title}</strong>
                  <span>
                    {booking.date} {isRtl ? "ـ" : "—"} {booking.time}
                  </span>
                </div>
                <span className={`trainer-mini-status ${booking.status}`}>
                  {booking.status === "confirmed"
                    ? isRtl
                      ? "تأیید شده"
                      : "Confirmed"
                    : isRtl
                    ? "لغو شده"
                    : "Cancelled"}
                </span>
              </div>
            ))}
          </div>
        )}
      </article>

      <article className="trainer-panel-card">
        <div className="trainer-panel-heading">
          <ClipboardList />
          <h2>{isRtl ? "یادداشت‌ها و پیگیری‌ها" : "Notes & Follow-Ups"}</h2>
        </div>

        <form className="trainer-followup-form" onSubmit={addNote}>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder={isRtl ? "عنوان پیگیری" : "Follow-up title"}
          />

          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder={
              isRtl
                ? "توضیحات و اقدام موردنیاز..."
                : "Notes and recommended action..."
            }
            rows="3"
          />

          {error && <p className="trainer-form-error">{error}</p>}

          <button className="trainer-primary-button" type="submit">
            <Plus size={17} />
            {isRtl ? "ثبت پیگیری" : "Add Follow-Up"}
          </button>
        </form>

        <div className="trainer-followup-list">
          {followUps.length === 0 ? (
            <p>
              {isRtl
                ? "هنوز یادداشتی ثبت نشده است."
                : "No follow-up notes recorded yet."}
            </p>
          ) : (
            followUps.map((item) => (
              <div className="trainer-followup-item" key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.note}</p>
                  <span>{item.date}</span>
                </div>

                {item.status === "completed" ? (
                  <span className="trainer-completed">
                    <CheckCircle2 size={16} />
                    {isRtl ? "انجام شد" : "Completed"}
                  </span>
                ) : (
                  <button
                    type="button"
                    className="trainer-complete-button"
                    onClick={() => completeFollowUp(item.id)}
                  >
                    {isRtl ? "تکمیل پیگیری" : "Mark Complete"}
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </article>
    </section>
  );
}
