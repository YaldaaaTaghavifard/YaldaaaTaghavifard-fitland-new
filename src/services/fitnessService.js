import { initialFitnessData } from "../data/fitnessSeed";

const FITNESS_KEY = "fitland_fitness_data";

function getAllData() {
  const saved = localStorage.getItem(FITNESS_KEY);

  if (!saved) {
    localStorage.setItem(FITNESS_KEY, JSON.stringify(initialFitnessData));
    return initialFitnessData;
  }

  try {
    return JSON.parse(saved);
  } catch {
    localStorage.setItem(FITNESS_KEY, JSON.stringify(initialFitnessData));
    return initialFitnessData;
  }
}

function saveAllData(data) {
  localStorage.setItem(FITNESS_KEY, JSON.stringify(data));
}

function ensureMember(data, memberId) {
  if (!data[memberId]) {
    data[memberId] = {
      trainingPlan: null,
      nutritionPlan: null,
      measurements: [],
    };
  }

  return data[memberId];
}

function localizeTrainingPlan(plan, seedPlan, lang) {
  if (!plan) return null;
  if (lang !== "en") return plan;

  return {
    ...plan,
    title: plan.titleEn || seedPlan?.titleEn || plan.title,
    trainerName: plan.trainerNameEn || seedPlan?.trainerNameEn || plan.trainerName,
    description: plan.descriptionEn || seedPlan?.descriptionEn || plan.description,
    days: (plan.days || []).map((day) => {
      const seedDay = seedPlan?.days?.find((d) => d.id === day.id);
      return {
        ...day,
        title: day.titleEn || seedDay?.titleEn || day.title,
        focus: day.focusEn || seedDay?.focusEn || day.focus,
        exercises: (day.exercises || []).map((ex) => {
          const seedEx = seedDay?.exercises?.find((e) => e.id === ex.id);
          return {
            ...ex,
            name: ex.nameEn || seedEx?.nameEn || ex.name,
            reps: ex.repsEn || seedEx?.repsEn || ex.reps,
            description: ex.descriptionEn || seedEx?.descriptionEn || ex.description,
          };
        }),
      };
    }),
  };
}

function localizeNutritionPlan(plan, seedPlan, lang) {
  if (!plan) return null;
  if (lang !== "en") return plan;

  return {
    ...plan,
    title: plan.titleEn || seedPlan?.titleEn || plan.title,
    trainerName: plan.trainerNameEn || seedPlan?.trainerNameEn || plan.trainerName,
    description: plan.descriptionEn || seedPlan?.descriptionEn || plan.description,
    meals: (plan.meals || []).map((meal) => {
      const seedMeal = seedPlan?.meals?.find((m) => m.id === meal.id);
      return {
        ...meal,
        name: meal.nameEn || seedMeal?.nameEn || meal.name,
        foods: meal.foodsEn || seedMeal?.foodsEn || meal.foods,
        note: meal.noteEn || seedMeal?.noteEn || meal.note,
      };
    }),
  };
}

export const fitnessService = {
  getMemberFitness(memberId) {
    const data = getAllData();
    return data[memberId] || initialFitnessData["member-1"] || null;
  },

  getTrainingPlan(memberId, lang = "fa") {
    const plan = this.getMemberFitness(memberId)?.trainingPlan || null;
    const seedPlan =
      initialFitnessData[memberId]?.trainingPlan ||
      initialFitnessData["member-1"]?.trainingPlan;
    return localizeTrainingPlan(plan, seedPlan, lang);
  },

  getNutritionPlan(memberId, lang = "fa") {
    const plan = this.getMemberFitness(memberId)?.nutritionPlan || null;
    const seedPlan =
      initialFitnessData[memberId]?.nutritionPlan ||
      initialFitnessData["member-1"]?.nutritionPlan;
    return localizeNutritionPlan(plan, seedPlan, lang);
  },

  getMeasurements(memberId, lang = "fa") {
    const records = this.getMemberFitness(memberId)?.measurements || [];
    const seedRecords =
      initialFitnessData[memberId]?.measurements ||
      initialFitnessData["member-1"]?.measurements ||
      [];

    return [...records]
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((rec) => {
        if (lang !== "en") return rec;
        const seedRec = seedRecords.find((r) => r.id === rec.id);
        return {
          ...rec,
          notes: rec.notesEn || seedRec?.notesEn || rec.notes,
        };
      });
  },

  addMeasurement(memberId, measurement) {
    const data = getAllData();
    const member = ensureMember(data, memberId);

    const record = {
      ...measurement,
      id: `measurement-${Date.now()}`,
    };

    member.measurements = [...(member.measurements || []), record];

    saveAllData(data);

    return {
      success: true,
      data: record,
    };
  },

  deleteMeasurement(memberId, measurementId) {
    const data = getAllData();
    const member = data[memberId];

    if (!member) {
      return { success: false, message: "اطلاعات عضو پیدا نشد." };
    }

    member.measurements = (member.measurements || []).filter(
      (item) => item.id !== measurementId
    );

    saveAllData(data);

    return { success: true };
  },
};