/**
 * FitLand Exercise Library & Performance Service
 * - Single source of truth for Exercise catalog (`fitland_exercises`)
 * - Athlete exercise performance logs (`fitland_exercise_performances`)
 * - Preserves existing LocalStorage entries and ensures non-destructive archiving
 */

import { EXERCISE_TAXONOMY, initialExerciseLibrary } from "../data/exerciseLibrarySeed.js";

const EXERCISES_KEY = "fitland_exercises";
const PERFORMANCES_KEY = "fitland_exercise_performances";

const initialPerformances = [
  {
    id: "perf-seed-1",
    memberId: "member-1",
    workoutExerciseId: "ex-1",
    exerciseId: "ex-bench-press",
    exerciseNameFa: "پرس سینه هالتر",
    exerciseNameEn: "Barbell Bench Press",
    dayId: "day-1",
    dayName: "روز اول",
    status: "completed",
    actualSets: 4,
    actualReps: "10",
    actualWeight: 45,
    duration: "12 دقیقه",
    note: "اجرای کنترل‌شده؛ در ست آخر فرم کاملاً حفظ شد.",
    completedAt: "2026-10-28",
  },
  {
    id: "perf-seed-2",
    memberId: "member-1",
    workoutExerciseId: "ex-7",
    exerciseId: "ex-squat",
    exerciseNameFa: "اسکوات با هالتر",
    exerciseNameEn: "Barbell Back Squat",
    dayId: "day-3",
    dayName: "روز سوم",
    status: "completed",
    actualSets: 4,
    actualReps: "10",
    actualWeight: 55,
    duration: "15 دقیقه",
    note: "عمق مناسب و بدون درد زانو.",
    completedAt: "2026-10-30",
  },
];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("fitland_data_change", { detail: { key } }));
    }
    return true;
  } catch {
    return false;
  }
}

function ensureExercisesInitialized() {
  const existing = readJson(EXERCISES_KEY, null);
  if (!Array.isArray(existing) || existing.length === 0) {
    writeJson(EXERCISES_KEY, initialExerciseLibrary);
    return [...initialExerciseLibrary];
  }

  // Non-destructive additive backfill: preserve custom/edited exercises, add any missing seed IDs
  const existingIds = new Set(existing.map((e) => e.id));
  const missing = initialExerciseLibrary.filter((seedItem) => !existingIds.has(seedItem.id));
  if (missing.length > 0) {
    const merged = [...existing, ...missing];
    writeJson(EXERCISES_KEY, merged);
    return merged;
  }
  return existing;
}

function ensurePerformancesInitialized() {
  const existing = readJson(PERFORMANCES_KEY, null);
  if (!Array.isArray(existing)) {
    writeJson(PERFORMANCES_KEY, initialPerformances);
    return [...initialPerformances];
  }
  return existing;
}

function buildLookup(list) {
  const map = {};
  for (const item of list) {
    map[item.id] = item;
  }
  return map;
}

const MUSCLE_MAP = buildLookup(EXERCISE_TAXONOMY.muscleGroups);
const EQUIPMENT_MAP = buildLookup(EXERCISE_TAXONOMY.equipment);
const BODYPART_MAP = buildLookup(EXERCISE_TAXONOMY.bodyParts);
const DISCIPLINE_MAP = buildLookup(EXERCISE_TAXONOMY.sportDisciplines);
const DIFFICULTY_MAP = buildLookup(EXERCISE_TAXONOMY.difficulties);
const TYPE_MAP = buildLookup(EXERCISE_TAXONOMY.exerciseTypes);

export const exerciseService = {
  taxonomy: EXERCISE_TAXONOMY,

  getLabel(group, id, lang = "fa") {
    const maps = {
      muscle: MUSCLE_MAP,
      equipment: EQUIPMENT_MAP,
      bodyPart: BODYPART_MAP,
      discipline: DISCIPLINE_MAP,
      difficulty: DIFFICULTY_MAP,
      type: TYPE_MAP,
    };
    const entry = maps[group]?.[id];
    if (!entry) return id || "—";
    return lang === "en" ? entry.labelEn : entry.labelFa;
  },

  getAllExercises({ includeInactive = false } = {}) {
    const all = ensureExercisesInitialized();
    if (includeInactive) return all;
    return all.filter((ex) => ex.isActive !== false);
  },

  getExerciseById(id) {
    if (!id) return null;
    const all = ensureExercisesInitialized();
    return all.find((ex) => ex.id === id) || null;
  },

  findByName(name) {
    if (!name) return null;
    const normalized = String(name).trim().toLowerCase();
    const all = ensureExercisesInitialized();
    return (
      all.find(
        (ex) =>
          ex.nameFa?.toLowerCase() === normalized ||
          ex.nameEn?.toLowerCase() === normalized
      ) || null
    );
  },

  filterExercises(
    {
      search = "",
      primaryMuscle = "all",
      equipment = "all",
      sportDiscipline = "all",
      bodyPart = "all",
      difficulty = "all",
      exerciseType = "all",
      sortBy = "name",
      includeInactive = false,
      lang = "fa",
    } = {}
  ) {
    const base = this.getAllExercises({ includeInactive });
    const term = search.trim().toLowerCase();

    const filtered = base.filter((ex) => {
      if (primaryMuscle !== "all" && !(ex.primaryMuscles || []).includes(primaryMuscle)) {
        return false;
      }
      if (equipment !== "all" && !(ex.equipment || []).includes(equipment)) {
        return false;
      }
      if (sportDiscipline !== "all" && ex.sportDiscipline !== sportDiscipline) {
        return false;
      }
      if (bodyPart !== "all" && ex.bodyPart !== bodyPart) {
        return false;
      }
      if (difficulty !== "all" && ex.difficulty !== difficulty) {
        return false;
      }
      if (exerciseType !== "all" && ex.exerciseType !== exerciseType) {
        return false;
      }
      if (term) {
        const haystack = [
          ex.nameFa,
          ex.nameEn,
          ex.descriptionFa,
          ex.descriptionEn,
          ...(ex.tags || []),
          ...(ex.primaryMuscles || []).map((m) => this.getLabel("muscle", m, "fa")),
          ...(ex.primaryMuscles || []).map((m) => this.getLabel("muscle", m, "en")),
          ...(ex.equipment || []).map((eq) => this.getLabel("equipment", eq, "fa")),
          ...(ex.equipment || []).map((eq) => this.getLabel("equipment", eq, "en")),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(term)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "difficulty_asc") {
        return (
          (DIFFICULTY_MAP[a.difficulty]?.rank || 1) -
          (DIFFICULTY_MAP[b.difficulty]?.rank || 1)
        );
      }
      if (sortBy === "difficulty_desc") {
        return (
          (DIFFICULTY_MAP[b.difficulty]?.rank || 1) -
          (DIFFICULTY_MAP[a.difficulty]?.rank || 1)
        );
      }
      const nameA = lang === "en" ? a.nameEn || a.nameFa : a.nameFa || a.nameEn;
      const nameB = lang === "en" ? b.nameEn || b.nameFa : b.nameFa || b.nameEn;
      return nameA.localeCompare(nameB, lang === "en" ? "en" : "fa");
    });

    return sorted;
  },

  getSimilarExercises(exercise, limit = 4) {
    if (!exercise) return [];
    const active = this.getAllExercises({ includeInactive: false });
    const altSet = new Set(exercise.alternatives || []);
    const primarySet = new Set(exercise.primaryMuscles || []);

    const scored = active
      .filter((item) => item.id !== exercise.id)
      .map((item) => {
        let score = 0;
        if (altSet.has(item.id)) score += 10;
        if ((item.primaryMuscles || []).some((m) => primarySet.has(m))) score += 5;
        if (item.bodyPart === exercise.bodyPart) score += 2;
        if ((item.equipment || []).some((e) => (exercise.equipment || []).includes(e))) {
          score += 1;
        }
        return { item, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, limit).map((entry) => entry.item);
  },

  getAlternatives(exercise) {
    if (!exercise || !Array.isArray(exercise.alternatives)) return [];
    return exercise.alternatives
      .map((id) => this.getExerciseById(id))
      .filter((item) => item && item.isActive !== false);
  },

  /**
   * Resolve a WorkoutExercise item stored inside a training plan against the library
   * without mutating the library item or breaking plans if an exercise was archived.
   */
  resolveWorkoutExercise(workoutItem, lang = "fa") {
    if (!workoutItem) return null;
    const lib =
      (workoutItem.exerciseId && this.getExerciseById(workoutItem.exerciseId)) ||
      this.findByName(workoutItem.nameEn || workoutItem.name);

    const isEn = lang === "en";
    const resolvedName = isEn
      ? workoutItem.nameEn || lib?.nameEn || workoutItem.name
      : workoutItem.name || lib?.nameFa || workoutItem.nameEn;

    const executionSummary = lib
      ? isEn
        ? lib.instructionsEn?.slice(0, 2).join(" ") || lib.descriptionEn
        : lib.instructionsFa?.slice(0, 2).join(" ") || lib.descriptionFa
      : isEn
      ? workoutItem.descriptionEn || workoutItem.description || ""
      : workoutItem.description || "";

    const safetySummary = lib
      ? isEn
        ? lib.safetyNotesEn
        : lib.safetyNotesFa
      : "";

    return {
      ...workoutItem,
      exerciseId: workoutItem.exerciseId || lib?.id || null,
      displayName: resolvedName,
      libraryExercise: lib,
      isArchived: lib ? lib.isActive === false : false,
      executionSummary,
      safetySummary,
      tutorialUrl: lib?.tutorialUrl || "",
      animationUrl: lib?.animationUrl || "",
      thumbnailUrl: lib?.thumbnailUrl || "",
    };
  },

  // ================= ADMIN MANAGEMENT (RBAC-checked) =================
  addExercise(payload, actorRole = "admin", lang = "fa") {
    if (actorRole !== "admin") {
      return {
        success: false,
        code: "UNAUTHORIZED",
        message:
          lang === "en"
            ? "Only administrators can add exercises to the library."
            : "فقط مدیر سامانه مجاز به افزودن حرکت جدید است.",
      };
    }

    if (!payload?.nameFa?.trim() || !payload?.nameEn?.trim()) {
      return {
        success: false,
        code: "INVALID_INPUT",
        message:
          lang === "en"
            ? "Both Persian and English exercise names are required."
            : "وارد کردن نام فارسی و نام انگلیسی حرکت الزامی است.",
      };
    }

    const all = ensureExercisesInitialized();
    const id = `ex-custom-${Date.now()}`;
    const newItem = {
      id,
      nameFa: payload.nameFa.trim(),
      nameEn: payload.nameEn.trim(),
      descriptionFa: payload.descriptionFa?.trim() || "توضیح حرکت ورزشی در کتابخانه فیت‌لند.",
      descriptionEn: payload.descriptionEn?.trim() || "Exercise description in FitLand library.",
      primaryMuscles:
        Array.isArray(payload.primaryMuscles) && payload.primaryMuscles.length
          ? payload.primaryMuscles
          : ["chest"],
      secondaryMuscles: Array.isArray(payload.secondaryMuscles)
        ? payload.secondaryMuscles
        : [],
      equipment:
        Array.isArray(payload.equipment) && payload.equipment.length
          ? payload.equipment
          : ["bodyweight"],
      difficulty: payload.difficulty || "beginner",
      bodyPart: payload.bodyPart || "upper",
      sportDiscipline: payload.sportDiscipline || "fitness",
      exerciseType: payload.exerciseType || "compound",
      motionPattern: payload.motionPattern || "press_horizontal",
      suggestedGifPath: `/media/exercises/${id}.gif`,
      animationUrl: payload.animationUrl?.trim() || "",
      thumbnailUrl: payload.thumbnailUrl?.trim() || "",
      tutorialUrl: payload.tutorialUrl?.trim() || "",
      startingPositionFa: payload.startingPositionFa?.trim() || "",
      startingPositionEn: payload.startingPositionEn?.trim() || "",
      instructionsFa: Array.isArray(payload.instructionsFa)
        ? payload.instructionsFa
        : String(payload.instructionsFa || "")
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
      instructionsEn: Array.isArray(payload.instructionsEn)
        ? payload.instructionsEn
        : String(payload.instructionsEn || "")
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
      commonMistakesFa: Array.isArray(payload.commonMistakesFa)
        ? payload.commonMistakesFa
        : String(payload.commonMistakesFa || "")
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
      commonMistakesEn: Array.isArray(payload.commonMistakesEn)
        ? payload.commonMistakesEn
        : String(payload.commonMistakesEn || "")
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
      safetyNotesFa: payload.safetyNotesFa?.trim() || "",
      safetyNotesEn: payload.safetyNotesEn?.trim() || "",
      alternatives: Array.isArray(payload.alternatives) ? payload.alternatives : [],
      tags: Array.isArray(payload.tags) ? payload.tags : [],
      isActive: true,
    };

    const next = [newItem, ...all];
    writeJson(EXERCISES_KEY, next);
    return { success: true, exercise: newItem };
  },

  updateExercise(id, patch, actorRole = "admin", lang = "fa") {
    if (actorRole !== "admin") {
      return {
        success: false,
        code: "UNAUTHORIZED",
        message:
          lang === "en"
            ? "Only administrators can modify exercise records."
            : "فقط مدیر سامانه مجاز به ویرایش حرکات کتابخانه است.",
      };
    }

    const all = ensureExercisesInitialized();
    const index = all.findIndex((item) => item.id === id);
    if (index === -1) {
      return {
        success: false,
        code: "NOT_FOUND",
        message: lang === "en" ? "Exercise not found." : "حرکت موردنظر یافت نشد.",
      };
    }

    const current = all[index];
    const normalizeLines = (val, fallbackArr) => {
      if (Array.isArray(val)) return val;
      if (typeof val === "string") {
        return val
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      }
      return fallbackArr || [];
    };

    const updated = {
      ...current,
      ...patch,
      id: current.id,
      instructionsFa: normalizeLines(patch.instructionsFa, current.instructionsFa),
      instructionsEn: normalizeLines(patch.instructionsEn, current.instructionsEn),
      commonMistakesFa: normalizeLines(patch.commonMistakesFa, current.commonMistakesFa),
      commonMistakesEn: normalizeLines(patch.commonMistakesEn, current.commonMistakesEn),
    };

    const next = [...all];
    next[index] = updated;
    writeJson(EXERCISES_KEY, next);
    return { success: true, exercise: updated };
  },

  /**
   * Non-destructive archive/restore: historical plans referencing this exercise continue working.
   */
  toggleArchiveExercise(id, actorRole = "admin", lang = "fa") {
    if (actorRole !== "admin") {
      return {
        success: false,
        code: "UNAUTHORIZED",
        message:
          lang === "en"
            ? "Only administrators can archive or restore exercises."
            : "فقط مدیر سامانه مجاز به غیرفعال یا فعال‌سازی حرکات است.",
      };
    }

    const all = ensureExercisesInitialized();
    const index = all.findIndex((item) => item.id === id);
    if (index === -1) {
      return {
        success: false,
        code: "NOT_FOUND",
        message: lang === "en" ? "Exercise not found." : "حرکت یافت نشد.",
      };
    }

    const nextActive = all[index].isActive === false ? true : false;
    const next = [...all];
    next[index] = { ...all[index], isActive: nextActive };
    writeJson(EXERCISES_KEY, next);
    return { success: true, exercise: next[index], isActive: nextActive };
  },

  // ================= ATHLETE PERFORMANCE LOGGING =================
  getMemberPerformances(memberId) {
    const all = ensurePerformancesInitialized();
    return all
      .filter((entry) => entry.memberId === memberId)
      .sort((a, b) => (b.completedAt || "").localeCompare(a.completedAt || ""));
  },

  logPerformance(payload, actorRole = "member", lang = "fa") {
    if (!["member", "admin"].includes(actorRole)) {
      return {
        success: false,
        code: "UNAUTHORIZED",
        message:
          lang === "en"
            ? "Unauthorized role for logging athlete workout performance."
            : "فقط عضو می‌تواند عملکرد تمرینی خود را ثبت کند.",
      };
    }

    if (!payload?.memberId || !payload?.workoutExerciseId) {
      return {
        success: false,
        code: "INVALID_INPUT",
        message:
          lang === "en"
            ? "Missing member or exercise identifier."
            : "شناسه ورزشکار یا حرکت نامعتبر است.",
      };
    }

    const status = payload.status === "not_completed" ? "not_completed" : "completed";
    const actualSets = Number(payload.actualSets || 0);
    const actualWeight = Number(payload.actualWeight || 0);

    if (actualSets < 0 || actualWeight < 0) {
      return {
        success: false,
        code: "INVALID_NUMBER",
        message:
          lang === "en"
            ? "Sets and weight cannot be negative."
            : "مقدار ست یا وزنه نمی‌تواند منفی باشد.",
      };
    }

    const record = {
      id: `perf-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      memberId: payload.memberId,
      workoutExerciseId: payload.workoutExerciseId,
      exerciseId: payload.exerciseId || null,
      exerciseNameFa: payload.exerciseNameFa || "",
      exerciseNameEn: payload.exerciseNameEn || payload.exerciseNameFa || "",
      dayId: payload.dayId || "",
      dayName: payload.dayName || "",
      status,
      actualSets: status === "completed" ? Math.max(1, actualSets || 1) : actualSets,
      actualReps: String(payload.actualReps || (status === "completed" ? "10" : "0")).trim(),
      actualWeight,
      duration: String(payload.duration || "").trim(),
      note: String(payload.note || "").trim(),
      completedAt: payload.completedAt || new Date().toISOString().slice(0, 10),
    };

    const all = ensurePerformancesInitialized();
    const next = [record, ...all];
    writeJson(PERFORMANCES_KEY, next);
    return { success: true, record };
  },

  getPerformanceSummary(memberId) {
    const logs = this.getMemberPerformances(memberId);
    const completed = logs.filter((l) => l.status === "completed");
    const skipped = logs.filter((l) => l.status === "not_completed");
    const totalVolume = completed.reduce(
      (sum, item) =>
        sum +
        Number(item.actualSets || 0) *
          (parseInt(item.actualReps, 10) || 1) *
          Number(item.actualWeight || 0),
      0
    );

    return {
      totalLogs: logs.length,
      completedCount: completed.length,
      skippedCount: skipped.length,
      completionRate: logs.length ? Math.round((completed.length / logs.length) * 100) : 0,
      totalVolumeKg: totalVolume,
      latestLogs: logs.slice(0, 10),
    };
  },
};
