import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Plus,
  Trash2,
  Save,
  Dumbbell,
  Utensils,
  Library,
  RefreshCw,
  CheckCircle2,
  Eye,
} from "lucide-react";
import { trainerService } from "../../services/trainerService";
import { exerciseService } from "../../services/exerciseService";
import ExercisePickerModal from "../../components/exercises/ExercisePickerModal";
import ExerciseDetailsModal from "../../components/exercises/ExerciseDetailsModal";
import ExerciseMotionViewer from "../../components/exercises/ExerciseMotionViewer";

function createWorkoutExerciseFromLibrary(libEx, order = 1) {
  return {
    id: `wex-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    exerciseId: libEx.id,
    name: libEx.nameFa,
    nameEn: libEx.nameEn,
    sets: 3,
    reps: "10 تا 12",
    repsEn: "10–12",
    suggestedWeight: libEx.equipment?.includes("bodyweight") ? "وزن بدن" : "20",
    duration: libEx.exerciseType === "isometric" || libEx.exerciseType === "cardio" ? "45 ثانیه" : "",
    restSeconds: 60,
    rest: 60,
    weeklyFrequency: 2,
    coachNote: "",
    order,
  };
}

function createManualWorkoutExercise(order = 1) {
  return {
    id: `wex-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    exerciseId: null,
    name: "",
    nameEn: "",
    sets: 3,
    reps: "12",
    suggestedWeight: "",
    duration: "",
    restSeconds: 60,
    rest: 60,
    weeklyFrequency: 2,
    coachNote: "",
    order,
  };
}

export default function TrainerPlanEditor({ type = "training" }) {
  const { memberId } = useParams();
  const { user } = useAuth();
  const { language, isRtl } = useLanguage();
  const trainerId = user?.id || "trainer-1";

  const [member, setMember] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const [trainingTitle, setTrainingTitle] = useState("");
  const [days, setDays] = useState([]);

  const [nutritionTitle, setNutritionTitle] = useState("");
  const [meals, setMeals] = useState([]);

  // Library Picker Modal State
  const [pickerState, setPickerState] = useState({
    open: false,
    dayId: null,
    mode: "add", // "add" | "swap"
    targetWorkoutExerciseId: null,
    initialMuscle: "all",
  });
  const [inspectExercise, setInspectExercise] = useState(null);

  const isTraining = type === "training";
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  useEffect(() => {
    const found = trainerService
      .getAssignedMembers(trainerId, language)
      .find((item) => item.id === memberId);
    setMember(found || null);

    if (isTraining) {
      const plan = found?.trainingPlan;

      setTrainingTitle(
        plan?.title || (isRtl ? "برنامه تمرینی جدید" : "New Training Plan")
      );
      setDays(
        plan?.days?.length
          ? plan.days.map((d) => ({
              ...d,
              exercises: (d.exercises || []).map((ex, i) => ({
                ...ex,
                restSeconds: Number(ex.restSeconds ?? ex.rest ?? 60),
                suggestedWeight: ex.suggestedWeight ?? "",
                duration: ex.duration ?? "",
                weeklyFrequency: Number(ex.weeklyFrequency ?? 1),
                coachNote: ex.coachNote ?? ex.description ?? "",
                order: ex.order ?? i + 1,
              })),
            }))
          : [
              {
                id: `day-${Date.now()}`,
                name: isRtl ? "شنبه" : "Saturday",
                focus: isRtl ? "تمرین عمومی" : "Full Body Workout",
                exercises: [],
              },
            ]
      );
    } else {
      const plan = found?.nutritionPlan;

      setNutritionTitle(
        plan?.title || (isRtl ? "برنامه تغذیه جدید" : "New Nutrition Plan")
      );
      setMeals(
        plan?.meals?.length
          ? plan.meals
          : [
              {
                id: `meal-${Date.now()}`,
                name: isRtl ? "صبحانه" : "Breakfast",
                time: "08:00",
                foods: [],
                note: "",
              },
            ]
      );
    }
  }, [memberId, isTraining, trainerId, language, isRtl]);

  function updateDay(dayId, field, value) {
    setDays((current) =>
      current.map((day) =>
        day.id === dayId ? { ...day, [field]: value } : day
      )
    );
  }

  function updateExercise(dayId, exerciseId, field, value) {
    setDays((current) =>
      current.map((day) =>
        day.id === dayId
          ? {
              ...day,
              exercises: day.exercises.map((exercise) =>
                exercise.id === exerciseId
                  ? {
                      ...exercise,
                      [field]: value,
                      ...(field === "restSeconds" ? { rest: value } : {}),
                    }
                  : exercise
              ),
            }
          : day
      )
    );
  }

  function removeExercise(dayId, exerciseId) {
    setDays((current) =>
      current.map((day) =>
        day.id === dayId
          ? {
              ...day,
              exercises: day.exercises
                .filter((ex) => ex.id !== exerciseId)
                .map((ex, i) => ({ ...ex, order: i + 1 })),
            }
          : day
      )
    );
  }

  function moveExercise(dayId, index, direction) {
    setDays((current) =>
      current.map((day) => {
        if (day.id !== dayId) return day;
        const list = [...day.exercises];
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= list.length) return day;
        const temp = list[index];
        list[index] = list[targetIndex];
        list[targetIndex] = temp;
        return {
          ...day,
          exercises: list.map((ex, i) => ({ ...ex, order: i + 1 })),
        };
      })
    );
  }

  function handlePickerPick(libEx) {
    const { dayId, mode, targetWorkoutExerciseId } = pickerState;
    if (!dayId) return;

    setDays((current) =>
      current.map((day) => {
        if (day.id !== dayId) return day;
        if (mode === "swap" && targetWorkoutExerciseId) {
          return {
            ...day,
            exercises: day.exercises.map((ex) =>
              ex.id === targetWorkoutExerciseId
                ? {
                    ...ex,
                    exerciseId: libEx.id,
                    name: libEx.nameFa,
                    nameEn: libEx.nameEn,
                  }
                : ex
            ),
          };
        }

        const nextOrder = (day.exercises?.length || 0) + 1;
        return {
          ...day,
          exercises: [
            ...(day.exercises || []),
            createWorkoutExerciseFromLibrary(libEx, nextOrder),
          ],
        };
      })
    );

    setPickerState((prev) => ({ ...prev, open: false }));
  }

  function addDay() {
    setDays((current) => [
      ...current,
      {
        id: `day-${Date.now()}`,
        name: isRtl ? "روز جدید" : "New Day",
        focus: isRtl ? "تمرین جدید" : "Workout Focus",
        exercises: [],
      },
    ]);
  }

  function removeDay(dayId) {
    setDays((current) => current.filter((day) => day.id !== dayId));
  }

  function addMeal() {
    setMeals((current) => [
      ...current,
      {
        id: `meal-${Date.now()}`,
        name: isRtl ? "وعده جدید" : "New Meal",
        time: "12:00",
        foods: [],
        note: "",
      },
    ]);
  }

  function updateMeal(mealId, field, value) {
    setMeals((current) =>
      current.map((meal) =>
        meal.id === mealId ? { ...meal, [field]: value } : meal
      )
    );
  }

  function savePlan(event) {
    event.preventDefault();
    if (!member) return;

    if (isTraining) {
      if (!trainingTitle.trim() || days.length === 0) {
        setMessageType("error");
        setMessage(
          isRtl
            ? "عنوان برنامه و حداقل یک روز تمرین لازم است."
            : "Plan title and at least one training day are required."
        );
        return;
      }

      const invalidExercise = days.some((day) =>
        day.exercises.some((exercise) => !exercise.name?.trim())
      );

      if (invalidExercise) {
        setMessageType("error");
        setMessage(
          isRtl
            ? "نام تمام حرکات تمرینی را وارد کنید یا از کتابخانه انتخاب نمایید."
            : "Please specify a name or library item for every exercise."
        );
        return;
      }

      const result = trainerService.updateTrainingPlan(
        memberId,
        {
          title: trainingTitle.trim(),
          titleEn: trainingTitle.trim(),
          trainer: user?.name || (isRtl ? "مربی فیت‌لند" : "FitLand Coach"),
          trainerName: user?.name || (isRtl ? "مربی فیت‌لند" : "FitLand Coach"),
          trainerNameEn: "FitLand Coach",
          startDate: new Date().toISOString().slice(0, 10),
          endDate: "",
          description: isRtl
            ? "برنامه اختصاصی تنظیم‌شده توسط مربی و متصل به کتابخانه حرکات فیت‌لند."
            : "Personalized workout routine designed by your FitLand coach and linked to the Exercise Library.",
          descriptionEn:
            "Personalized workout routine designed by your FitLand coach and linked to the Exercise Library.",
          days,
        },
        user?.role || "trainer"
      );

      if (result && result.success === false) {
        setMessageType("error");
        setMessage(result.message);
        return;
      }
    } else {
      if (!nutritionTitle.trim() || meals.length === 0) {
        setMessageType("error");
        setMessage(
          isRtl
            ? "عنوان برنامه و حداقل یک وعده لازم است."
            : "Plan title and at least one meal are required."
        );
        return;
      }

      trainerService.updateNutritionPlan(
        memberId,
        {
          title: nutritionTitle.trim(),
          trainer: user?.name || (isRtl ? "مربی فیت‌لند" : "FitLand Coach"),
          meals: meals.map((meal) => ({
            ...meal,
            foods: Array.isArray(meal.foods)
              ? meal.foods
              : String(meal.foods || "")
                  .split(",")
                  .map((food) => food.trim())
                  .filter(Boolean),
          })),
          description: isRtl
            ? "این برنامه توسط مربی فیت‌لند ثبت شده است."
            : "This plan was created by a FitLand coach.",
        },
        user?.role || "trainer"
      );
    }

    setMessageType("success");
    setMessage(
      isRtl
        ? "برنامه تمرینی با موفقیت ذخیره و در پنل عضو فعال شد."
        : "Plan saved and assigned to member dashboard successfully."
    );
  }

  if (!member) {
    return (
      <div className="trainer-empty">
        <h2>{isRtl ? "عضو پیدا نشد" : "Member Not Found"}</h2>
        <Link to="/trainer/members">{isRtl ? "بازگشت" : "Back"}</Link>
      </div>
    );
  }

  return (
    <section className="trainer-page">
      <Link className="trainer-back-link" to={`/trainer/members/${memberId}`}>
        <BackArrow size={17} />
        {isRtl ? "بازگشت به پرونده عضو" : "Back to Member Profile"}
      </Link>

      <div className="trainer-page-heading">
        <div>
          <span>{isTraining ? "TRAINING EDITOR · EXERCISE LIBRARY" : "NUTRITION EDITOR"}</span>
          <h1>
            {isTraining
              ? isRtl
                ? "طراحی و ویرایش برنامه تمرینی"
                : "Design & Edit Training Plan"
              : isRtl
              ? "ویرایش برنامه تغذیه"
              : "Edit Nutrition Plan"}
          </h1>
          <p>
            {isRtl ? "ورزشکار انتخاب‌شده: " : "Selected Athlete: "}
            <strong>{member.name}</strong>
          </p>
        </div>

        <div className="trainer-heading-icon">
          {isTraining ? <Dumbbell /> : <Utensils />}
        </div>
      </div>

      <form className="trainer-editor" onSubmit={savePlan}>
        <label>
          {isRtl ? "عنوان برنامه" : "Plan Title"}
          <input
            value={isTraining ? trainingTitle : nutritionTitle}
            onChange={(event) =>
              isTraining
                ? setTrainingTitle(event.target.value)
                : setNutritionTitle(event.target.value)
            }
            required
          />
        </label>

        {isTraining ? (
          <>
            {days.map((day) => (
              <article className="trainer-editor-card" key={day.id}>
                <div className="trainer-editor-card-heading">
                  <h3>
                    {isRtl ? "روز / جلسه تمرین" : "Training Day / Session"}
                  </h3>
                  <button
                    type="button"
                    className="trainer-icon-danger"
                    onClick={() => removeDay(day.id)}
                    aria-label={isRtl ? "حذف روز" : "Remove day"}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="trainer-editor-fields">
                  <label>
                    {isRtl ? "نام روز (مثلاً شنبه یا جلسه A)" : "Day Label"}
                    <input
                      value={day.name}
                      onChange={(event) =>
                        updateDay(day.id, "name", event.target.value)
                      }
                    />
                  </label>

                  <label>
                    {isRtl ? "گروه تمرینی" : "Workout Focus"}
                    <input
                      value={day.focus}
                      onChange={(event) =>
                        updateDay(day.id, "focus", event.target.value)
                      }
                    />
                  </label>
                </div>

                {day.exercises.length === 0 ? (
                  <div className="exlib-day-empty">
                    <p>
                      {isRtl
                        ? "هنوز حرکتی به این جلسه اضافه نشده است. از کتابخانه حرکات انتخاب کنید."
                        : "No exercises added to this day yet. Pick exercises from the library below."}
                    </p>
                  </div>
                ) : (
                  <div className="exlib-editor-list">
                    {day.exercises.map((exercise, idx) => {
                      const libEx =
                        (exercise.exerciseId &&
                          exerciseService.getExerciseById(exercise.exerciseId)) ||
                        exerciseService.findByName(exercise.nameEn || exercise.name);
                      const primaryMuscle = libEx?.primaryMuscles?.[0] || "all";

                      return (
                        <div className="exlib-workout-row" key={exercise.id}>
                          <div className="exlib-workout-row-top">
                            <div className="exlib-workout-preview-head">
                              <span className="exlib-order-num">#{idx + 1}</span>
                              {libEx && (
                                <div className="exlib-mini-thumb">
                                  <ExerciseMotionViewer
                                    exercise={libEx}
                                    isRtl={isRtl}
                                    compact
                                    showControls={false}
                                  />
                                </div>
                              )}
                              <div>
                                <strong>
                                  {libEx
                                    ? isRtl
                                      ? libEx.nameFa
                                      : libEx.nameEn
                                    : exercise.name || (isRtl ? "حرکت جدید" : "New Exercise")}
                                </strong>
                                {libEx && (
                                  <small className="exlib-linked-label">
                                    {isRtl ? libEx.nameEn : libEx.nameFa} ·{" "}
                                    {libEx.isActive === false
                                      ? isRtl
                                        ? "آرشیوشده در کتابخانه"
                                        : "Archived in library"
                                      : isRtl
                                      ? "متصل به کتابخانه"
                                      : "Linked to library"}
                                  </small>
                                )}
                              </div>
                            </div>

                            <div className="exlib-workout-row-tools">
                              {libEx && (
                                <button
                                  type="button"
                                  className="btn btn-outline btn-sm"
                                  onClick={() => setInspectExercise(libEx)}
                                  title={isRtl ? "مشاهده جزئیات" : "Inspect"}
                                >
                                  <Eye size={14} />
                                </button>
                              )}

                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() =>
                                  setPickerState({
                                    open: true,
                                    dayId: day.id,
                                    mode: "swap",
                                    targetWorkoutExerciseId: exercise.id,
                                    initialMuscle: primaryMuscle,
                                  })
                                }
                              >
                                <RefreshCw size={14} />
                                <span>{isRtl ? "جایگزینی مشابه" : "Swap"}</span>
                              </button>

                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                disabled={idx === 0}
                                onClick={() => moveExercise(day.id, idx, -1)}
                                aria-label={isRtl ? "انتقال به بالا" : "Move up"}
                              >
                                <ArrowUp size={14} />
                              </button>

                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                disabled={idx === day.exercises.length - 1}
                                onClick={() => moveExercise(day.id, idx, 1)}
                                aria-label={isRtl ? "انتقال به پایین" : "Move down"}
                              >
                                <ArrowDown size={14} />
                              </button>

                              <button
                                type="button"
                                className="trainer-icon-danger"
                                onClick={() => removeExercise(day.id, exercise.id)}
                                aria-label={isRtl ? "حذف حرکت" : "Remove exercise"}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </div>

                          <div className="exlib-prescription-grid">
                            <label>
                              {isRtl ? "عنوان حرکت در برنامه" : "Exercise Title"}
                              <input
                                value={exercise.name}
                                onChange={(e) =>
                                  updateExercise(day.id, exercise.id, "name", e.target.value)
                                }
                                required
                              />
                            </label>

                            <label>
                              {isRtl ? "تعداد ست" : "Sets"}
                              <input
                                type="number"
                                min="1"
                                max="20"
                                value={exercise.sets}
                                onChange={(e) =>
                                  updateExercise(
                                    day.id,
                                    exercise.id,
                                    "sets",
                                    Number(e.target.value)
                                  )
                                }
                              />
                            </label>

                            <label>
                              {isRtl ? "تکرار" : "Reps"}
                              <input
                                value={exercise.reps}
                                onChange={(e) =>
                                  updateExercise(day.id, exercise.id, "reps", e.target.value)
                                }
                              />
                            </label>

                            <label>
                              {isRtl ? "وزن پیشنهادی (kg)" : "Target Weight (kg)"}
                              <input
                                value={exercise.suggestedWeight || ""}
                                onChange={(e) =>
                                  updateExercise(
                                    day.id,
                                    exercise.id,
                                    "suggestedWeight",
                                    e.target.value
                                  )
                                }
                                placeholder={isRtl ? "مثلاً ۳۰ یا وزن بدن" : "e.g. 30 or BW"}
                              />
                            </label>

                            <label>
                              {isRtl ? "مدت زمان" : "Duration"}
                              <input
                                value={exercise.duration || ""}
                                onChange={(e) =>
                                  updateExercise(
                                    day.id,
                                    exercise.id,
                                    "duration",
                                    e.target.value
                                  )
                                }
                                placeholder={isRtl ? "مثلاً ۴۵ ثانیه" : "e.g. 45s"}
                              />
                            </label>

                            <label>
                              {isRtl ? "استراحت (ثانیه)" : "Rest (sec)"}
                              <input
                                type="number"
                                min="0"
                                value={exercise.restSeconds ?? exercise.rest ?? 60}
                                onChange={(e) =>
                                  updateExercise(
                                    day.id,
                                    exercise.id,
                                    "restSeconds",
                                    Number(e.target.value)
                                  )
                                }
                              />
                            </label>

                            <label>
                              {isRtl ? "دفعات در هفته" : "Weekly Freq."}
                              <input
                                type="number"
                                min="1"
                                max="7"
                                value={exercise.weeklyFrequency ?? 2}
                                onChange={(e) =>
                                  updateExercise(
                                    day.id,
                                    exercise.id,
                                    "weeklyFrequency",
                                    Number(e.target.value)
                                  )
                                }
                              />
                            </label>

                            <label className="exlib-note-field">
                              {isRtl ? "توضیح اختصاصی مربی" : "Coach's Custom Note"}
                              <input
                                value={exercise.coachNote || ""}
                                onChange={(e) =>
                                  updateExercise(
                                    day.id,
                                    exercise.id,
                                    "coachNote",
                                    e.target.value
                                  )
                                }
                                placeholder={
                                  isRtl
                                    ? "نکته اجرایی اختصاصی برای این ورزشکار..."
                                    : "Specific execution cues for this athlete..."
                                }
                              />
                            </label>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="exlib-day-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() =>
                      setPickerState({
                        open: true,
                        dayId: day.id,
                        mode: "add",
                        targetWorkoutExerciseId: null,
                        initialMuscle: "all",
                      })
                    }
                  >
                    <Library size={15} />
                    <span>
                      {isRtl
                        ? "افزودن حرکت از کتابخانه"
                        : "Add Exercise from Library"}
                    </span>
                  </button>

                  <button
                    type="button"
                    className="trainer-secondary-button"
                    onClick={() =>
                      updateDay(day.id, "exercises", [
                        ...day.exercises,
                        createManualWorkoutExercise(day.exercises.length + 1),
                      ])
                    }
                  >
                    <Plus size={15} />
                    {isRtl ? "افزودن دستی حرکت" : "Add Custom Row"}
                  </button>
                </div>
              </article>
            ))}

            <button
              type="button"
              className="trainer-secondary-button"
              onClick={addDay}
            >
              <Plus size={16} />
              {isRtl ? "افزودن روز تمرینی جدید" : "Add Training Day"}
            </button>
          </>
        ) : (
          <>
            {meals.map((meal) => (
              <article className="trainer-editor-card" key={meal.id}>
                <div className="trainer-editor-card-heading">
                  <h3>{isRtl ? "وعده غذایی" : "Meal"}</h3>
                  <button
                    type="button"
                    className="trainer-icon-danger"
                    onClick={() =>
                      setMeals((current) =>
                        current.filter((item) => item.id !== meal.id)
                      )
                    }
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="trainer-editor-fields">
                  <label>
                    {isRtl ? "نام وعده" : "Meal Name"}
                    <input
                      value={meal.name}
                      onChange={(event) =>
                        updateMeal(meal.id, "name", event.target.value)
                      }
                    />
                  </label>

                  <label>
                    {isRtl ? "ساعت" : "Time"}
                    <input
                      type="time"
                      value={meal.time}
                      onChange={(event) =>
                        updateMeal(meal.id, "time", event.target.value)
                      }
                    />
                  </label>
                </div>

                <label>
                  {isRtl
                    ? "مواد غذایی (با کاما جدا کنید)"
                    : "Food Items (comma-separated)"}
                  <input
                    value={
                      Array.isArray(meal.foods)
                        ? meal.foods.join(", ")
                        : meal.foods
                    }
                    onChange={(event) =>
                      updateMeal(meal.id, "foods", event.target.value)
                    }
                  />
                </label>

                <label>
                  {isRtl ? "توضیحات مربی" : "Coach Notes"}
                  <textarea
                    rows="2"
                    value={meal.note || ""}
                    onChange={(event) =>
                      updateMeal(meal.id, "note", event.target.value)
                    }
                  />
                </label>
              </article>
            ))}

            <button
              type="button"
              className="trainer-secondary-button"
              onClick={addMeal}
            >
              <Plus size={16} />
              {isRtl ? "افزودن وعده" : "Add Meal"}
            </button>
          </>
        )}

        {message && (
          <div
            className={`trainer-editor-message ${
              messageType === "error" ? "is-error" : "is-success"
            }`}
          >
            <CheckCircle2 size={16} />
            <span>{message}</span>
          </div>
        )}

        <button className="trainer-primary-button" type="submit">
          <Save size={17} />
          {isRtl
            ? "ذخیره برنامه و اختصاص به ورزشکار"
            : "Save & Assign Plan to Athlete"}
        </button>
      </form>

      <ExercisePickerModal
        isOpen={pickerState.open}
        onClose={() => setPickerState((prev) => ({ ...prev, open: false }))}
        onPick={handlePickerPick}
        initialMuscle={pickerState.initialMuscle}
        mode={pickerState.mode}
        language={language}
        isRtl={isRtl}
      />

      <ExerciseDetailsModal
        exercise={inspectExercise}
        isOpen={Boolean(inspectExercise)}
        onClose={() => setInspectExercise(null)}
        onSelectExercise={(nextEx) => setInspectExercise(nextEx)}
        language={language}
        isRtl={isRtl}
      />
    </section>
  );
}
