import { useState } from "react";
import {
  Dumbbell,
  Clock3,
  CalendarDays,
  UserRound,
  ChevronDown,
  ChevronUp,
  Info,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { fitnessService } from "../../services/fitnessService";

export default function MemberTraining() {
  const auth = useAuth();
  const { language, isRtl, formatNumber } = useLanguage();
  const memberId = auth.user?.id || auth.currentUser?.id || "member-1";

  const plan = fitnessService.getTrainingPlan(memberId, language);
  const [activeDay, setActiveDay] = useState(0);
  const [expandedExercise, setExpandedExercise] = useState(null);

  if (!plan) {
    return (
      <div className="fitness-empty">
        <Dumbbell size={42} />
        <h2>
          {isRtl ? "هنوز برنامه تمرینی ندارید" : "No Workout Plan Assigned Yet"}
        </h2>
        <p>
          {isRtl
            ? "پس از ثبت برنامه توسط مربی، اینجا می‌توانید آن را مشاهده کنید."
            : "Once your coach publishes your routine, it will appear right here."}
        </p>
      </div>
    );
  }

  const selectedDay = plan.days[activeDay];

  return (
    <div className="fitness-page">
      <div className="fitness-page-heading">
        <div>
          <span className="member-eyebrow">
            {isRtl ? "برنامه ورزشی" : "Workout Program"}
          </span>
          <h1>{isRtl ? "برنامه تمرینی من" : "My Training Plan"}</h1>
          <p>
            {isRtl
              ? "برنامه تمرینی اختصاص‌یافته به حساب شما"
              : "Personalized training routine assigned to your account"}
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
          </div>
        </div>
      </section>

      <section className="fitness-content-card">
        <div className="fitness-section-title">
          <div>
            <h2>{isRtl ? "روزهای تمرینی" : "Training Split Days"}</h2>
            <p>
              {isRtl
                ? "برای مشاهده حرکات هر روز، آن را انتخاب کن."
                : "Select any training day to view assigned exercises, sets, and rest periods."}
            </p>
          </div>
        </div>

        <div className="training-day-tabs">
          {plan.days.map((day, index) => (
            <button
              key={day.id}
              type="button"
              className={activeDay === index ? "active" : ""}
              onClick={() => {
                setActiveDay(index);
                setExpandedExercise(null);
              }}
            >
              <span>{day.title}</span>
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
                const expanded = expandedExercise === exercise.id;

                return (
                  <article className="exercise-item" key={exercise.id}>
                    <div className="exercise-main">
                      <div className="exercise-number">
                        {formatNumber(index + 1)}
                      </div>

                      <div className="exercise-information">
                        <h4>{exercise.name}</h4>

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
                          <span>
                            <Clock3 size={13} />
                            {isRtl
                              ? `${formatNumber(exercise.rest)} ثانیه استراحت`
                              : `${formatNumber(exercise.rest)}s rest`}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="exercise-expand-button"
                        onClick={() =>
                          setExpandedExercise(expanded ? null : exercise.id)
                        }
                        aria-label={
                          isRtl ? "نمایش توضیحات حرکت" : "Toggle exercise form notes"
                        }
                      >
                        {expanded ? (
                          <ChevronUp size={20} />
                        ) : (
                          <ChevronDown size={20} />
                        )}
                      </button>
                    </div>

                    {expanded && (
                      <div className="exercise-description">
                        <Info size={16} />
                        <p>{exercise.description}</p>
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
            ? "این برنامه نمونه آموزشی است. در صورت وجود درد، آسیب یا محدودیت جسمی، اجرای حرکات باید با نظر مربی واجد صلاحیت و متخصص مربوطه تنظیم شود."
            : "This routine is an educational demo program. If you experience pain, injury, or physical limitations, consult a certified coach or healthcare specialist."}
        </p>
      </div>
    </div>
  );
}