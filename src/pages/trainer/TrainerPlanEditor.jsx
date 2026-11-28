
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Dumbbell,
  Utensils,
} from "lucide-react";
import { trainerService } from "../../services/trainerService";

function newExercise() {
  return {
    id: Date.now(),
    name: "",
    sets: 3,
    reps: "12",
    rest: 60,
  };
}

export default function TrainerPlanEditor({ type = "training" }) {
  const { memberId } = useParams();
  const { user } = useAuth();
  const { language, isRtl } = useLanguage();
  const trainerId = user?.id || "trainer-1";

  const [member, setMember] = useState(null);
  const [message, setMessage] = useState("");

  const [trainingTitle, setTrainingTitle] = useState("");
  const [days, setDays] = useState([]);

  const [nutritionTitle, setNutritionTitle] = useState("");
  const [meals, setMeals] = useState([]);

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
          ? plan.days
          : [
              {
                id: `day-${Date.now()}`,
                name: isRtl ? "شنبه" : "Saturday",
                focus: isRtl ? "تمرین عمومی" : "Full Body Workout",
                exercises: [newExercise()],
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
                  ? { ...exercise, [field]: value }
                  : exercise
              ),
            }
          : day
      )
    );
  }

  function addDay() {
    setDays((current) => [
      ...current,
      {
        id: `day-${Date.now()}`,
        name: isRtl ? "روز جدید" : "New Day",
        focus: isRtl ? "تمرین جدید" : "Workout Focus",
        exercises: [newExercise()],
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
        setMessage(
          isRtl
            ? "عنوان برنامه و حداقل یک روز تمرین لازم است."
            : "Plan title and at least one training day are required."
        );
        return;
      }

      const invalidExercise = days.some((day) =>
        day.exercises.some((exercise) => !exercise.name.trim())
      );

      if (invalidExercise) {
        setMessage(
          isRtl
            ? "نام تمام حرکات تمرینی را وارد کنید."
            : "Please enter a name for every exercise."
        );
        return;
      }

      trainerService.updateTrainingPlan(memberId, {
        title: trainingTitle,
        trainer: isRtl ? "مربی فیت‌لند" : "FitLand Coach",
        startDate: new Date().toISOString().slice(0, 10),
        endDate: "",
        days,
      });
    } else {
      if (!nutritionTitle.trim() || meals.length === 0) {
        setMessage(
          isRtl
            ? "عنوان برنامه و حداقل یک وعده لازم است."
            : "Plan title and at least one meal are required."
        );
        return;
      }

      trainerService.updateNutritionPlan(memberId, {
        title: nutritionTitle,
        trainer: isRtl ? "مربی فیت‌لند" : "FitLand Coach",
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
      });
    }

    setMessage(
      isRtl ? "برنامه با موفقیت ذخیره شد." : "Plan saved successfully."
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
      <Link
        className="trainer-back-link"
        to={`/trainer/members/${memberId}`}
      >
        <BackArrow size={17} />
        {isRtl ? "بازگشت به پرونده عضو" : "Back to Member Profile"}
      </Link>

      <div className="trainer-page-heading">
        <div>
          <span>{isTraining ? "TRAINING EDITOR" : "NUTRITION EDITOR"}</span>
          <h1>
            {isTraining
              ? isRtl
                ? "ویرایش برنامه تمرینی"
                : "Edit Training Plan"
              : isRtl
              ? "ویرایش برنامه تغذیه"
              : "Edit Nutrition Plan"}
          </h1>
          <p>
            {isRtl ? "عضو: " : "Member: "}
            {member.name}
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
                  <h3>{isRtl ? "روز تمرین" : "Training Day"}</h3>
                  <button
                    type="button"
                    className="trainer-icon-danger"
                    onClick={() => removeDay(day.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="trainer-editor-fields">
                  <label>
                    {isRtl ? "نام روز" : "Day Name"}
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

                {day.exercises.map((exercise) => (
                  <div className="trainer-exercise-editor" key={exercise.id}>
                    <label>
                      {isRtl ? "نام حرکت" : "Exercise Name"}
                      <input
                        value={exercise.name}
                        onChange={(event) =>
                          updateExercise(
                            day.id,
                            exercise.id,
                            "name",
                            event.target.value
                          )
                        }
                        required
                      />
                    </label>

                    <label>
                      {isRtl ? "ست" : "Sets"}
                      <input
                        type="number"
                        min="1"
                        value={exercise.sets}
                        onChange={(event) =>
                          updateExercise(
                            day.id,
                            exercise.id,
                            "sets",
                            Number(event.target.value)
                          )
                        }
                      />
                    </label>

                    <label>
                      {isRtl ? "تکرار" : "Reps"}
                      <input
                        value={exercise.reps}
                        onChange={(event) =>
                          updateExercise(
                            day.id,
                            exercise.id,
                            "reps",
                            event.target.value
                          )
                        }
                      />
                    </label>

                    <label>
                      {isRtl ? "استراحت (ثانیه)" : "Rest (sec)"}
                      <input
                        type="number"
                        min="0"
                        value={exercise.rest}
                        onChange={(event) =>
                          updateExercise(
                            day.id,
                            exercise.id,
                            "rest",
                            Number(event.target.value)
                          )
                        }
                      />
                    </label>
                  </div>
                ))}

                <button
                  type="button"
                  className="trainer-secondary-button"
                  onClick={() =>
                    updateDay(day.id, "exercises", [
                      ...day.exercises,
                      newExercise(),
                    ])
                  }
                >
                  <Plus size={16} />
                  {isRtl ? "افزودن حرکت" : "Add Exercise"}
                </button>
              </article>
            ))}

            <button
              type="button"
              className="trainer-secondary-button"
              onClick={addDay}
            >
              <Plus size={16} />
              {isRtl ? "افزودن روز تمرینی" : "Add Training Day"}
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

        {message && <div className="trainer-editor-message">{message}</div>}

        <button className="trainer-primary-button" type="submit">
          <Save size={17} />
          {isRtl ? "ذخیره برنامه" : "Save Plan"}
        </button>
      </form>
    </section>
  );
}
