import { useEffect, useState } from "react";
import {
  Dumbbell,
  Clock3,
  CalendarDays,
  UserRound,
  Info,
  PlayCircle,
  VideoOff,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  ClipboardCheck,
  Weight,
  Repeat,
  History,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { fitnessService } from "../../services/fitnessService";
import { exerciseService } from "../../services/exerciseService";
import ExerciseMotionViewer from "../../components/exercises/ExerciseMotionViewer";
import ExerciseDetailsModal from "../../components/exercises/ExerciseDetailsModal";

export default function MemberTraining() {
  const auth = useAuth();
  const { language, isRtl, formatNumber } = useLanguage();
  const memberId = auth.user?.id || auth.currentUser?.id || "member-1";

  const [refreshTick, setRefreshTick] = useState(0);
  const [activeDay, setActiveDay] = useState(0);
  const [tutorialModalExercise, setTutorialModalExercise] = useState(null);

  // Per-exercise Athlete Performance Log form state
  const [openLogExerciseId, setOpenLogExerciseId] = useState(null);
  const [logStatus, setLogStatus] = useState("completed");
  const [actualSets, setActualSets] = useState("3");
  const [actualReps, setActualReps] = useState("10");
  const [actualWeight, setActualWeight] = useState("20");
  const [actualDuration, setActualDuration] = useState("");
  const [logDate, setLogDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [logNote, setLogNote] = useState("");
  const [logFeedback, setLogFeedback] = useState({ type: "", text: "" });

  useEffect(() => {
    const sync = () => setRefreshTick((v) => v + 1);
    window.addEventListener("fitland_data_change", sync);
    return () => window.removeEventListener("fitland_data_change", sync);
  }, []);

  void refreshTick;
  const plan = fitnessService.getTrainingPlan(memberId, language);
  const allPerformances = exerciseService.getMemberPerformances(memberId);

  const openPerformanceForm = (exercise) => {
    setOpenLogExerciseId(
      openLogExerciseId === exercise.id ? null : exercise.id
    );
    setLogStatus("completed");
    setActualSets(String(exercise.sets || 3));
    setActualReps(String(exercise.reps || "10"));
    setActualWeight(
      String(parseFloat(exercise.suggestedWeight) || 0)
    );
    setActualDuration(exercise.duration || "");
    setLogDate(new Date().toISOString().slice(0, 10));
    setLogNote("");
    setLogFeedback({ type: "", text: "" });
  };

  const handleSavePerformance = (event, exercise, day) => {
    event.preventDefault();
    const res = exerciseService.logPerformance(
      {
        memberId,
        workoutExerciseId: String(exercise.id),
        exerciseId: exercise.exerciseId,
        exerciseNameFa: exercise.libraryExercise?.nameFa || exercise.name,
        exerciseNameEn: exercise.libraryExercise?.nameEn || exercise.nameEn || exercise.name,
        dayId: day.id,
        dayName: day.title || day.name,
        status: logStatus,
        actualSets: Number(actualSets || 0),
        actualReps,
        actualWeight: Number(actualWeight || 0),
        duration: actualDuration,
        note: logNote,
        completedAt: logDate,
      },
      auth.user?.role || "member",
      language
    );

    if (!res.success) {
      setLogFeedback({ type: "error", text: res.message });
      return;
    }

    setLogFeedback({
      type: "success",
      text: isRtl
        ? "عملکرد تمرینی شما با موفقیت در تاریخچه ثبت شد (بدون تغییر برنامه اصلی مربی)."
        : "Workout performance logged to your history (coach template preserved).",
    });
    setRefreshTick((v) => v + 1);
    setTimeout(() => {
      setOpenLogExerciseId(null);
      setLogFeedback({ type: "", text: "" });
    }, 1500);
  };

  if (!plan) {
    return (
      <div className="fitness-empty">
        <Dumbbell size={42} />
        <h2>
          {isRtl ? "هنوز برنامه تمرینی ندارید" : "No Workout Plan Assigned Yet"}
        </h2>
        <p>
          {isRtl
            ? "پس از ثبت برنامه توسط مربی، اینجا می‌توانید حرکات و آموزش اجرای آن‌ها را مشاهده کنید."
            : "Once your coach publishes your routine, exercises and tutorials will appear here."}
        </p>
      </div>
    );
  }

  const safeDayIndex = Math.min(activeDay, Math.max(0, (plan.days?.length || 1) - 1));
  const selectedDay = plan.days?.[safeDayIndex];

  return (
    <div className="fitness-page">
      <div className="fitness-page-heading">
        <div>
          <span className="member-eyebrow">
            {isRtl ? "برنامه ورزشی هوشمند" : "Workout Program"}
          </span>
          <h1>{isRtl ? "برنامه تمرینی من" : "My Training Plan"}</h1>
          <p>
            {isRtl
              ? "مشاهده برنامه اختصاصی مربی، آموزش اجرای صحیح زیر هر حرکت و ثبت عملکرد واقعی شما"
              : "View your coach-assigned routine, movement tutorials underneath each exercise, and log your workout performance."}
          </p>
        </div>

        <div className="fitness-heading-icon">
          <Dumbbell size={30} />
        </div>
      </div>

      <section className="fitness-plan-banner">
        <div>
          <span className="fitness-plan-label">
            {isRtl ? "برنامه فعال" : "Active Program"}
          </span>
          <h2>{plan.title}</h2>
          <p>{plan.description}</p>

          <div className="fitness-plan-meta">
            <span>
              <UserRound size={16} />
              {isRtl ? `مربی: ${plan.trainerName}` : `Coach: ${plan.trainerName}`}
            </span>

            <span>
              <CalendarDays size={16} />
              {isRtl ? `شروع: ${plan.startDate}` : `Start Date: ${plan.startDate}`}
            </span>

            <span>
              <ClipboardCheck size={16} />
              {isRtl
                ? `${formatNumber(allPerformances.length)} گزارش عملکرد ثبت‌شده`
                : `${formatNumber(allPerformances.length)} Performance Logs`}
            </span>
          </div>
        </div>
      </section>

      <section className="fitness-content-card">
        <div className="fitness-section-title">
          <div>
            <h2>{isRtl ? "روزهای تمرینی" : "Training Split Days"}</h2>
            <p>
              {isRtl
                ? "برای مشاهده حرکات و آموزش هر روز، آن را انتخاب کنید."
                : "Select any training day to view exercises, tutorials, and log your sets."}
            </p>
          </div>
        </div>

        <div className="training-day-tabs">
          {(plan.days || []).map((day, index) => (
            <button
              key={day.id}
              type="button"
              className={safeDayIndex === index ? "active" : ""}
              onClick={() => {
                setActiveDay(index);
                setOpenLogExerciseId(null);
              }}
            >
              <span>{day.title || day.name}</span>
              <small>{day.focus}</small>
            </button>
          ))}
        </div>

        {selectedDay && (
          <div className="training-day-content">
            <div className="training-day-heading">
              <div>
                <span>{isRtl ? "تمرکز این جلسه" : "Session Focus"}</span>
                <h3>{selectedDay.focus}</h3>
              </div>

              <span className="exercise-count">
                {isRtl
                  ? `${formatNumber(selectedDay.exercises.length)} حرکت`
                  : `${formatNumber(selectedDay.exercises.length)} Exercises`}
              </span>
            </div>

            <div className="exercise-list">
              {selectedDay.exercises.map((exercise, index) => {
                const lib = exercise.libraryExercise;
                const hasVideoTutorial = Boolean(exercise.tutorialUrl?.trim());
                const exerciseLogs = allPerformances.filter(
                  (p) =>
                    String(p.workoutExerciseId) === String(exercise.id) ||
                    (exercise.exerciseId && p.exerciseId === exercise.exerciseId)
                );
                const latestLog = exerciseLogs[0];
                const isLogging = openLogExerciseId === exercise.id;

                return (
                  <article className="exlib-member-ex-card" key={exercise.id}>
                    <div className="exlib-member-ex-top">
                      <div className="exercise-number">
                        {formatNumber(index + 1)}
                      </div>

                      <div className="exlib-member-ex-info">
                        <div className="exlib-member-ex-title-row">
                          <h4>{exercise.name}</h4>
                          {exercise.isArchived && (
                            <span className="exlib-archived-tag">
                              {isRtl ? "آرشیوشده در کتابخانه" : "Archived"}
                            </span>
                          )}
                          {latestLog && (
                            <span
                              className={`exlib-perf-pill ${
                                latestLog.status === "completed"
                                  ? "is-done"
                                  : "is-skipped"
                              }`}
                            >
                              {latestLog.status === "completed" ? (
                                <CheckCircle2 size={13} />
                              ) : (
                                <XCircle size={13} />
                              )}
                              <span>
                                {latestLog.status === "completed"
                                  ? isRtl
                                    ? `آخرین ثبت: انجام شد (${latestLog.completedAt})`
                                    : `Logged Done (${latestLog.completedAt})`
                                  : isRtl
                                  ? `آخرین ثبت: انجام نشد (${latestLog.completedAt})`
                                  : `Not Completed (${latestLog.completedAt})`}
                              </span>
                            </span>
                          )}
                        </div>

                        <div className="exercise-meta">
                          <span>
                            {isRtl
                              ? `${formatNumber(exercise.sets)} ست`
                              : `${formatNumber(exercise.sets)} sets`}
                          </span>
                          <span>
                            {isRtl
                              ? `${exercise.reps} تکرار`
                              : `${exercise.reps} reps`}
                          </span>
                          {exercise.suggestedWeight && (
                            <span>
                              <Weight size={13} />
                              {isRtl
                                ? `وزنه: ${exercise.suggestedWeight}`
                                : `Load: ${exercise.suggestedWeight}`}
                            </span>
                          )}
                          {exercise.duration && (
                            <span>
                              {isRtl
                                ? `مدت: ${exercise.duration}`
                                : `Duration: ${exercise.duration}`}
                            </span>
                          )}
                          <span>
                            <Clock3 size={13} />
                            {isRtl
                              ? `${formatNumber(exercise.restSeconds ?? exercise.rest ?? 60)} ثانیه استراحت`
                              : `${formatNumber(exercise.restSeconds ?? exercise.rest ?? 60)}s rest`}
                          </span>
                          {exercise.weeklyFrequency && (
                            <span>
                              <Repeat size={13} />
                              {isRtl
                                ? `${formatNumber(exercise.weeklyFrequency)} بار در هفته`
                                : `${formatNumber(exercise.weeklyFrequency)}x/wk`}
                            </span>
                          )}
                        </div>

                        {(exercise.coachNote || exercise.description) && (
                          <p className="exlib-coach-note-box">
                            <strong>{isRtl ? "توضیح مربی: " : "Coach Note: "}</strong>
                            {exercise.coachNote || exercise.description}
                          </p>
                        )}
                      </div>

                      <div className="exlib-member-ex-actions">
                        <button
                          type="button"
                          className={`btn btn-sm ${isLogging ? "btn-outline" : "btn-primary"}`}
                          onClick={() => openPerformanceForm(exercise)}
                        >
                          <ClipboardCheck size={14} />
                          <span>
                            {isLogging
                              ? isRtl
                                ? "بستن فرم عملکرد"
                                : "Close Log Form"
                              : isRtl
                              ? "ثبت عملکرد"
                              : "Log Performance"}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Mandatory Embedded Tutorial Section Directly Under Each Exercise */}
                    <div className="exlib-member-tutorial-strip">
                      <div className="exlib-member-tutorial-preview">
                        <ExerciseMotionViewer
                          exercise={
                            lib || {
                              id: exercise.id,
                              nameFa: exercise.name,
                              nameEn: exercise.nameEn || exercise.name,
                              motionPattern: "press_horizontal",
                              animationUrl: "",
                            }
                          }
                          isRtl={isRtl}
                          compact
                          showControls
                        />
                      </div>

                      <div className="exlib-member-tutorial-content">
                        <div className="exlib-tutorial-title-row">
                          <PlayCircle size={16} />
                          <h5>
                            {isRtl ? "آموزش اجرای حرکت" : "Exercise Execution Tutorial"}
                          </h5>
                        </div>

                        {exercise.executionSummary && (
                          <p className="exlib-tutorial-summary">
                            <strong>{isRtl ? "اجرای صحیح: " : "Proper Form: "}</strong>
                            {exercise.executionSummary}
                          </p>
                        )}

                        {exercise.safetySummary && (
                          <p className="exlib-tutorial-safety">
                            <ShieldAlert size={14} />
                            <span>
                              <strong>{isRtl ? "نکته ایمنی: " : "Safety Tip: "}</strong>
                              {exercise.safetySummary}
                            </span>
                          </p>
                        )}

                        <div className="exlib-tutorial-cta-row">
                          {lib && (
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => setTutorialModalExercise(lib)}
                            >
                              <PlayCircle size={14} />
                              <span>
                                {isRtl
                                  ? "مشاهده آموزش و جزئیات کامل"
                                  : "Open Full Guide & Motion"}
                              </span>
                            </button>
                          )}

                          {hasVideoTutorial ? (
                            <a
                              href={exercise.tutorialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-primary btn-sm"
                            >
                              <PlayCircle size={14} />
                              <span>
                                {isRtl ? "مشاهده آموزش (لینک معتبر)" : "Watch Official Tutorial"}
                              </span>
                            </a>
                          ) : (
                            <button
                              type="button"
                              className="exlib-tutorial-disabled btn-sm"
                              disabled
                            >
                              <VideoOff size={14} />
                              <span>
                                {isRtl
                                  ? "ویدئوی آموزشی هنوز ثبت نشده است"
                                  : "Tutorial video not registered yet"}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Athlete Performance Logging Form */}
                    {isLogging && (
                      <form
                        className="exlib-perf-form"
                        onSubmit={(e) => handleSavePerformance(e, exercise, selectedDay)}
                      >
                        <div className="exlib-perf-form-head">
                          <strong>
                            {isRtl
                              ? `ثبت عملکرد امروز برای «${exercise.name}»`
                              : `Log Today's Performance — ${exercise.name}`}
                          </strong>
                          <small>
                            {isRtl
                              ? "برنامه اصلی مربی تغییر نمی‌کند و رکورد در تاریخچه پیشرفت شما ثبت می‌شود."
                              : "Saved separately to your progress log without altering coach's plan."}
                          </small>
                        </div>

                        <div className="exlib-perf-fields">
                          <label>
                            {isRtl ? "وضعیت انجام" : "Status"}
                            <select
                              value={logStatus}
                              onChange={(e) => setLogStatus(e.target.value)}
                            >
                              <option value="completed">
                                {isRtl ? "انجام شد" : "Completed"}
                              </option>
                              <option value="not_completed">
                                {isRtl ? "انجام نشد" : "Not Completed"}
                              </option>
                            </select>
                          </label>

                          <label>
                            {isRtl ? "تعداد ست واقعی" : "Actual Sets"}
                            <input
                              type="number"
                              min="0"
                              value={actualSets}
                              onChange={(e) => setActualSets(e.target.value)}
                            />
                          </label>

                          <label>
                            {isRtl ? "تکرار واقعی" : "Actual Reps"}
                            <input
                              value={actualReps}
                              onChange={(e) => setActualReps(e.target.value)}
                            />
                          </label>

                          <label>
                            {isRtl ? "وزنه استفاده‌شده (kg)" : "Weight Used (kg)"}
                            <input
                              type="number"
                              min="0"
                              step="0.5"
                              value={actualWeight}
                              onChange={(e) => setActualWeight(e.target.value)}
                            />
                          </label>

                          <label>
                            {isRtl ? "مدت / زمان" : "Duration"}
                            <input
                              value={actualDuration}
                              onChange={(e) => setActualDuration(e.target.value)}
                              placeholder={isRtl ? "مثلاً ۱۰ دقیقه" : "e.g. 10 mins"}
                            />
                          </label>

                          <label>
                            {isRtl ? "تاریخ انجام" : "Date"}
                            <input
                              type="date"
                              value={logDate}
                              onChange={(e) => setLogDate(e.target.value)}
                            />
                          </label>

                          <label className="exlib-note-field">
                            {isRtl ? "یادداشت ورزشکار" : "Athlete Note"}
                            <input
                              value={logNote}
                              onChange={(e) => setLogNote(e.target.value)}
                              placeholder={
                                isRtl
                                  ? "حس تمرین، فشار وزنه یا نکته برای مربی..."
                                  : "How it felt, RPE, or feedback for your coach..."
                              }
                            />
                          </label>
                        </div>

                        {logFeedback.text && (
                          <div
                            className={`exlib-perf-feedback ${
                              logFeedback.type === "error" ? "is-error" : "is-success"
                            }`}
                          >
                            {logFeedback.text}
                          </div>
                        )}

                        <div className="exlib-perf-submit-row">
                          <button type="submit" className="btn btn-primary btn-sm">
                            <CheckCircle2 size={15} />
                            <span>{isRtl ? "ثبت عملکرد در تاریخچه" : "Save Performance Log"}</span>
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setOpenLogExerciseId(null)}
                          >
                            {isRtl ? "انصراف" : "Cancel"}
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Compact History Preview for this exercise */}
                    {exerciseLogs.length > 0 && (
                      <div className="exlib-perf-history-mini">
                        <div className="exlib-perf-history-head">
                          <History size={14} />
                          <span>
                            {isRtl
                              ? `تاریخچه ثبت عملکرد (${formatNumber(exerciseLogs.length)} رکورد)`
                              : `Recorded History (${formatNumber(exerciseLogs.length)} logs)`}
                          </span>
                        </div>
                        <div className="exlib-perf-history-rows">
                          {exerciseLogs.slice(0, 3).map((rec) => (
                            <div key={rec.id} className="exlib-perf-history-row">
                              <span>{rec.completedAt}</span>
                              <span>
                                {rec.status === "completed"
                                  ? isRtl
                                    ? `${formatNumber(rec.actualSets)} ست × ${rec.actualReps} · ${formatNumber(rec.actualWeight)} kg`
                                    : `${rec.actualSets} sets × ${rec.actualReps} · ${rec.actualWeight} kg`
                                  : isRtl
                                  ? "انجام نشد"
                                  : "Not Completed"}
                              </span>
                              {rec.note && <small>«{rec.note}»</small>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <div className="fitness-note">
        <Info size={18} />
        <p>
          {isRtl
            ? "این برنامه آموزشی و نمایشی است. در صورت وجود درد، آسیب یا محدودیت جسمی، اجرای حرکات باید با نظر مربی واجد صلاحیت و متخصص مربوطه تنظیم شود."
            : "This routine is an educational program. If you experience pain, injury, or physical limitations, consult a certified coach or healthcare specialist."}
        </p>
      </div>

      <ExerciseDetailsModal
        exercise={tutorialModalExercise}
        isOpen={Boolean(tutorialModalExercise)}
        onClose={() => setTutorialModalExercise(null)}
        onSelectExercise={(nextEx) => setTutorialModalExercise(nextEx)}
        language={language}
        isRtl={isRtl}
      />
    </div>
  );
}