import { initialFitnessData } from "../data/fitnessSeed.js";
import { exerciseService } from "./exerciseService.js";

const FITNESS_KEY = "fitland_fitness_data";
const MEMBER_WORKSPACE_KEY = "fitland_member_workspace";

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

function getWorkspaceTrainingPlan(memberId) {
  try {
    const raw = localStorage.getItem(MEMBER_WORKSPACE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.[memberId]?.trainingPlan || null;
  } catch {
    return null;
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

  const isEn = lang === "en";

  return {
    ...plan,
    title: isEn ? plan.titleEn || seedPlan?.titleEn || plan.title : plan.title,
    trainerName: isEn
      ? plan.trainerNameEn || plan.trainerEn || seedPlan?.trainerNameEn || plan.trainerName || plan.trainer || "FitLand Coach"
      : plan.trainerName || plan.trainer || "سارا محمدی",
    description: isEn
      ? plan.descriptionEn || seedPlan?.descriptionEn || plan.description || ""
      : plan.description || "",
    days: (plan.days || []).map((day, dIdx) => {
      const seedDay = seedPlan?.days?.find((d) => d.id === day.id);
      const dayTitle = day.title || day.name || (isEn ? `Day ${dIdx + 1}` : `روز ${dIdx + 1}`);
      return {
        ...day,
        title: isEn ? day.titleEn || day.nameEn || seedDay?.titleEn || dayTitle : dayTitle,
        focus: isEn ? day.focusEn || seedDay?.focusEn || day.focus : day.focus,
        exercises: (day.exercises || []).map((ex, eIdx) => {
          const seedEx = seedDay?.exercises?.find((e) => e.id === ex.id);
          const mergedRaw = {
            ...ex,
            name: ex.name,
            nameEn: ex.nameEn || seedEx?.nameEn,
            reps: ex.reps,
            repsEn: ex.repsEn || seedEx?.repsEn,
            description: ex.coachNote || ex.description || seedEx?.description,
            descriptionEn: ex.coachNoteEn || ex.descriptionEn || seedEx?.descriptionEn,
            rest: Number(ex.restSeconds ?? ex.rest ?? 60),
            restSeconds: Number(ex.restSeconds ?? ex.rest ?? 60),
            order: ex.order ?? eIdx + 1,
          };
          const resolved = exerciseService.resolveWorkoutExercise(mergedRaw, lang);
          return {
            ...mergedRaw,
            ...resolved,
            name: resolved?.displayName || (isEn ? mergedRaw.nameEn || mergedRaw.name : mergedRaw.name),
            reps: isEn ? mergedRaw.repsEn || mergedRaw.reps : mergedRaw.reps,
            coachNote: ex.coachNote || (isEn ? mergedRaw.descriptionEn : mergedRaw.description) || "",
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
    const fitnessPlan = this.getMemberFitness(memberId)?.trainingPlan || null;
    const workspacePlan = getWorkspaceTrainingPlan(memberId);

    // Prefer trainer-saved workspace plan if it has been updated or created explicitly
    const plan =
      workspacePlan?.updatedAt || (!fitnessPlan && workspacePlan)
        ? workspacePlan
        : fitnessPlan || workspacePlan;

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