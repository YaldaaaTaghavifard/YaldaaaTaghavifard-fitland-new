
import { exerciseService } from "./exerciseService.js";

const TRAINER_KEY = "fitland_trainer_workspace";
const MEMBER_KEY = "fitland_member_workspace";
const FITNESS_KEY = "fitland_fitness_data";
const USERS_KEY = "fitland_users";

const today = () => new Date().toISOString().slice(0, 10);

const USER_NAME_EN = {
  "علی رضایی": "Ali Rezaei",
  "سارا محمدی": "Sara Mohammadi",
  "مدیر فیت‌لند": "FitLand Admin",
  "مریم احمدی": "Maryam Ahmadi",
  "نگار رضایی": "Negar Rezaei",
  "امیر کاظمی": "Amir Kazemi",
  "مربی فیت‌لند": "FitLand Coach",
};

const WORKSPACE_TEXT_EN = {
  "برنامه قدرتی و تناسب اندام": "Strength & Body Conditioning Plan",
  "برنامه تغذیه متعادل": "Balanced Nutrition Plan",
  "برنامه تمرینی جدید": "New Training Plan",
  "برنامه تغذیه جدید": "New Nutrition Plan",
  "تمرین قدرتی": "Strength Training",
  "فیتنس و هوازی": "Fitness & Cardio",
  "یوگا": "Yoga",
  "تمرین انعطاف‌پذیری": "Flexibility Training",
  "فیتنس و چربی‌سوزی HIIT": "HIIT Fat-Burn Fitness",
  "بررسی روند تمرین": "Review Training Progress",
  "وضعیت انجام برنامه تمرینی بررسی شود.": "Review workout plan adherence and weekly progress.",
  "شنبه": "Saturday",
  "دوشنبه": "Monday",
  "چهارشنبه": "Wednesday",
  "پایین‌تنه": "Lower Body",
  "بالاتنه": "Upper Body",
  "هوازی و میان‌تنه": "Cardio & Core",
  "اسکوات": "Squat",
  "لانج": "Lunges",
  "پرس پا": "Leg Press",
  "پرس سینه": "Bench Press",
  "لت سیم‌کش": "Lat Pulldown",
  "جلو بازو دمبل": "Dumbbell Bicep Curl",
  "تردمیل": "Treadmill",
  "پلانک": "Plank",
  "کرانچ": "Crunch",
  "20 دقیقه": "20 mins",
  "30 ثانیه": "30 secs",
  "صبحانه": "Breakfast",
  "میان‌وعده اول": "Morning Snack",
  "ناهار": "Lunch",
  "میان‌وعده دوم": "Afternoon Snack",
  "شام": "Dinner",
  "نان سبوس‌دار": "Whole-grain bread",
  "تخم‌مرغ": "Eggs",
  "پنیر": "Cheese",
  "گردو": "Walnuts",
  "یک عدد میوه": "1 piece of fruit",
  "چند عدد بادام": "Handful of almonds",
  "مرغ یا حبوبات": "Chicken or legumes",
  "برنج": "Rice",
  "سالاد": "Salad",
  "ماست": "Yogurt",
  "میوه": "Fruit",
  "پروتئین": "Lean protein",
  "سبزیجات": "Vegetables",
  "صبحانه را حذف نکنید و آب کافی بنوشید.": "Do not skip breakfast and drink plenty of water.",
  "میان‌وعده سبک.": "Light healthy snack.",
  "مقدار مصرف طبق برنامه مربی تنظیم شود.": "Adjust portions according to your coach's plan.",
  "در صورت نیاز به انرژی قبل از تمرین.": "Ideal if you need extra energy before training.",
  "شام متعادل و سبک.": "Balanced and light dinner.",
  "این برنامه نمونه و نمایشی است و باید توسط مربی متناسب با شرایط هر فرد تنظیم شود.":
    "This is a sample plan and should be customized by your coach for your individual needs.",
  "این برنامه توسط مربی فیت‌لند ثبت شده است.":
    "This plan was created by a FitLand coach.",
};

function translateText(value, lang) {
  if (lang !== "en" || !value) return value;
  return USER_NAME_EN[value] || WORKSPACE_TEXT_EN[value] || value;
}

function toLatinDigits(value) {
  if (typeof value !== "string") return value;
  return value.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
}

function localizePlan(plan, lang, type) {
  if (!plan) return null;

  if (type === "training") {
    const mappedDays = (plan.days || []).map((day) => ({
      ...day,
      name: lang === "en" ? day.nameEn || translateText(day.name, lang) : day.name,
      focus: lang === "en" ? day.focusEn || translateText(day.focus, lang) : day.focus,
      exercises: (day.exercises || []).map((ex, idx) => {
        const lib =
          (ex.exerciseId && exerciseService.getExerciseById(ex.exerciseId)) ||
          exerciseService.findByName(ex.nameEn || ex.name);
        return {
          ...ex,
          exerciseId: ex.exerciseId || lib?.id || null,
          order: ex.order ?? idx + 1,
          name:
            lang === "en"
              ? ex.nameEn || lib?.nameEn || translateText(ex.name, lang)
              : ex.name || lib?.nameFa,
          nameEn: ex.nameEn || lib?.nameEn || translateText(ex.name, "en"),
          reps: lang === "en" ? ex.repsEn || translateText(ex.reps, lang) : ex.reps,
          restSeconds: Number(ex.restSeconds ?? ex.rest ?? 60),
          suggestedWeight: ex.suggestedWeight ?? "",
          duration: ex.duration ?? "",
          weeklyFrequency: Number(ex.weeklyFrequency ?? 1),
          coachNote: ex.coachNote ?? ex.description ?? "",
        };
      }),
    }));

    if (lang !== "en") {
      return { ...plan, days: mappedDays };
    }

    return {
      ...plan,
      title: plan.titleEn || translateText(plan.title, lang),
      trainer: plan.trainerEn || translateText(plan.trainer, lang),
      days: mappedDays,
    };
  }

  if (lang !== "en") return plan;

  return {
    ...plan,
    title: plan.titleEn || translateText(plan.title, lang),
    trainer: plan.trainerEn || translateText(plan.trainer, lang),
    description: plan.descriptionEn || translateText(plan.description, lang),
    meals: (plan.meals || []).map((meal) => ({
      ...meal,
      name: meal.nameEn || translateText(meal.name, lang),
      time: toLatinDigits(meal.time),
      foods: (meal.foods || []).map((f) => translateText(f, lang)),
      note: meal.noteEn || translateText(meal.note, lang),
    })),
  };
}

const defaultTrainerData = {
  "trainer-1": {
    assignedMembers: ["member-1"],

    availability: [
      {
        id: "slot-1",
        date: "2026-11-02",
        start: "09:00",
        end: "12:00",
        status: "available",
      },
      {
        id: "slot-2",
        date: "2026-11-03",
        start: "14:00",
        end: "18:00",
        status: "available",
      },
      {
        id: "slot-3",
        date: "2026-11-04",
        start: "09:00",
        end: "12:00",
        status: "available",
      },
    ],

    followUps: [
      {
        id: "follow-1",
        memberId: "member-1",
        title: "بررسی روند تمرین",
        titleEn: "Review Training Progress",
        note: "وضعیت انجام برنامه تمرینی بررسی شود.",
        noteEn: "Review workout plan adherence and weekly progress.",
        date: "2026-11-01",
        status: "pending",
      },
    ],
  },
};

function readStorage(key, fallback = {}) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getTrainerData(trainerId) {
  const all = readStorage(TRAINER_KEY, null);

  if (!all) {
    writeStorage(TRAINER_KEY, defaultTrainerData);
    return defaultTrainerData[trainerId] || {
      assignedMembers: [],
      availability: [],
      followUps: [],
    };
  }

  if (!all[trainerId]) {
    all[trainerId] = {
      assignedMembers: [],
      availability: [],
      followUps: [],
    };
    writeStorage(TRAINER_KEY, all);
  }

  return all[trainerId];
}

function updateTrainerData(trainerId, updater) {
  const all = readStorage(TRAINER_KEY, defaultTrainerData);
  const current = getTrainerData(trainerId);
  all[trainerId] = updater(current);
  writeStorage(TRAINER_KEY, all);
  return all[trainerId];
}

function getMemberWorkspace() {
  return readStorage(MEMBER_KEY, {});
}

function saveMemberWorkspace(data) {
  writeStorage(MEMBER_KEY, data);
}

function getUsers() {
  return readStorage(USERS_KEY, []);
}

function getAssignedMemberIds(trainerId) {
  return getTrainerData(trainerId).assignedMembers || [];
}

function getAssignedMembers(trainerId, lang = "fa") {
  const assignedIds = getAssignedMemberIds(trainerId);
  const users = getUsers();
  const workspace = getMemberWorkspace();

  return assignedIds
    .map((id) => {
      const user = users.find((item) => item.id === id);
      if (!user || user.role !== "member") return null;

      const data = workspace[id] || {};
      const bookings = (data.bookings || []).map((booking) =>
        lang === "en"
          ? {
              ...booking,
              title: booking.titleEn || translateText(booking.title, lang),
              time: toLatinDigits(booking.time),
            }
          : booking
      );

      const performances = exerciseService.getMemberPerformances(id);

      return {
        ...user,
        name: lang === "en" ? user.nameEn || translateText(user.name, lang) : user.name,
        profile: data.profile || {},
        membership: data.membership || {},
        completedExercises: data.completedExercises || [],
        exercisePerformances: performances,
        bookings,
        invoices: data.invoices || [],
        trainingPlan: localizePlan(data.trainingPlan || null, lang, "training"),
        nutritionPlan: localizePlan(data.nutritionPlan || null, lang, "nutrition"),
      };
    })
    .filter(Boolean);
}

function getMemberData(memberId) {
  const workspace = getMemberWorkspace();
  return workspace[memberId] || null;
}

function updateMemberData(memberId, updater) {
  const workspace = getMemberWorkspace();
  const current = workspace[memberId] || {};
  workspace[memberId] = updater(current);
  saveMemberWorkspace(workspace);
  return workspace[memberId];
}

function addFollowUp(trainerId, followUp) {
  return updateTrainerData(trainerId, (current) => ({
    ...current,
    followUps: [
      {
        id: `follow-${Date.now()}`,
        createdAt: today(),
        status: "pending",
        ...followUp,
      },
      ...(current.followUps || []),
    ],
  }));
}

function updateFollowUp(trainerId, followUpId, status) {
  return updateTrainerData(trainerId, (current) => ({
    ...current,
    followUps: current.followUps.map((item) =>
      item.id === followUpId ? { ...item, status } : item
    ),
  }));
}

function addAvailability(trainerId, slot, lang = "fa") {
  const current = getTrainerData(trainerId);

  const overlapping = current.availability.some(
    (item) =>
      item.date === slot.date &&
      item.status === "available" &&
      slot.start < item.end &&
      slot.end > item.start
  );

  if (overlapping) {
    return {
      success: false,
      message:
        lang === "en"
          ? "This time slot overlaps with another available slot."
          : "این بازه با زمان آزاد دیگری هم‌پوشانی دارد.",
    };
  }

  updateTrainerData(trainerId, (data) => ({
    ...data,
    availability: [
      ...data.availability,
      { id: `slot-${Date.now()}`, status: "available", ...slot },
    ],
  }));

  return { success: true };
}

function removeAvailability(trainerId, slotId, lang = "fa") {
  const current = getTrainerData(trainerId);
  const slot = current.availability.find((item) => item.id === slotId);

  if (!slot || slot.status !== "available") {
    return {
      success: false,
      message:
        lang === "en"
          ? "This time slot cannot be deleted."
          : "این بازه قابل حذف نیست.",
    };
  }

  updateTrainerData(trainerId, (data) => ({
    ...data,
    availability: data.availability.filter((item) => item.id !== slotId),
  }));

  return { success: true };
}

function getAllBookings(trainerId, lang = "fa") {
  return getAssignedMembers(trainerId, lang).flatMap((member) =>
    (member.bookings || []).map((booking) => ({
      ...booking,
      memberId: member.id,
      memberName: member.name,
    }))
  );
}

function getMonthlyReport(trainerId, year, month, lang = "fa") {
  const members = getAssignedMembers(trainerId, lang);
  const prefix = `${year}-${String(month).padStart(2, "0")}`;

  const memberReports = members.map((member) => {
    const bookings = (member.bookings || []).filter(
      (item) => item.date?.startsWith(prefix)
    );

    const completed = (member.completedExercises || []).length;

    const activities = member.activities || [];

    const monthlyActivities = activities.filter(
      (item) =>
        item.date?.startsWith(prefix) ||
        item.createdAt?.startsWith(prefix)
    );

    return {
      memberId: member.id,
      memberName: member.name,
      completedExercises: completed,
      bookings: bookings.length,
      monthlyActivities: monthlyActivities.length,
      hasActivity: bookings.length > 0 || monthlyActivities.length > 0,
    };
  });

  return {
    year,
    month,
    totalMembers: members.length,
    activeMembers: memberReports.filter((item) => item.hasActivity).length,
    inactiveMembers: memberReports.filter((item) => !item.hasActivity).length,
    totalBookings: memberReports.reduce(
      (sum, item) => sum + item.bookings,
      0
    ),
    totalCompletedExercises: memberReports.reduce(
      (sum, item) => sum + item.completedExercises,
      0
    ),
    members: memberReports,
  };
}

export const trainerService = {
  getTrainerData,
  getAssignedMembers,
  getMemberData,
  getAssignedMemberIds,
  getAllBookings,
  addFollowUp,
  updateFollowUp,
  addAvailability,
  removeAvailability,
  getMonthlyReport,

  updateTrainingPlan(memberId, plan, actorRole = "trainer") {
    if (!["trainer", "admin"].includes(actorRole)) {
      return { success: false, message: "دسترسی غیرمجاز برای ثبت برنامه تمرینی." };
    }

    const updatedAt = new Date().toISOString();
    const enrichedPlan = {
      ...plan,
      updatedAt,
      days: (plan.days || []).map((day) => ({
        ...day,
        title: day.title || day.name,
        titleEn: day.titleEn || day.nameEn,
        exercises: (day.exercises || []).map((ex, idx) => ({
          ...ex,
          order: idx + 1,
          rest: Number(ex.restSeconds ?? ex.rest ?? 60),
          restSeconds: Number(ex.restSeconds ?? ex.rest ?? 60),
        })),
      })),
    };

    const res = updateMemberData(memberId, (current) => ({
      ...current,
      trainingPlan: enrichedPlan,
    }));

    // Keep fitland_fitness_data synchronized cleanly without overwriting other member fields
    const fitnessAll = readStorage(FITNESS_KEY, {});
    const memberFitness = fitnessAll[memberId] || {
      trainingPlan: null,
      nutritionPlan: null,
      measurements: [],
    };
    fitnessAll[memberId] = {
      ...memberFitness,
      trainingPlan: {
        ...enrichedPlan,
        trainerName: enrichedPlan.trainerName || enrichedPlan.trainer || "مربی فیت‌لند",
        trainerNameEn: enrichedPlan.trainerNameEn || enrichedPlan.trainerEn || "FitLand Coach",
      },
    };
    writeStorage(FITNESS_KEY, fitnessAll);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("fitland_data_change", { detail: { memberId } }));
    }

    return { success: true, ...res, trainingPlan: enrichedPlan };
  },

  updateNutritionPlan(memberId, plan, actorRole = "trainer") {
    if (!["trainer", "admin"].includes(actorRole)) {
      return { success: false, message: "دسترسی غیرمجاز برای ثبت برنامه تغذیه." };
    }
    const res = updateMemberData(memberId, (current) => ({
      ...current,
      nutritionPlan: plan,
    }));
    const fitnessAll = readStorage(FITNESS_KEY, {});
    const memberFitness = fitnessAll[memberId] || {
      trainingPlan: null,
      nutritionPlan: null,
      measurements: [],
    };
    fitnessAll[memberId] = {
      ...memberFitness,
      nutritionPlan: {
        ...plan,
        trainerName: plan.trainerName || plan.trainer || "مربی فیت‌لند",
        trainerNameEn: plan.trainerNameEn || plan.trainerEn || "FitLand Coach",
      },
    };
    writeStorage(FITNESS_KEY, fitnessAll);
    return { success: true, ...res };
  },

  assignMember(trainerId, memberId, lang = "fa") {
    const current = getTrainerData(trainerId);

    if (current.assignedMembers.includes(memberId)) {
      return {
        success: false,
        message:
          lang === "en"
            ? "This member is already assigned to the trainer."
            : "این عضو قبلاً به مربی اختصاص یافته است.",
      };
    }

    updateTrainerData(trainerId, (data) => ({
      ...data,
      assignedMembers: [...data.assignedMembers, memberId],
    }));

    return { success: true };
  },

  removeMember(trainerId, memberId) {
    updateTrainerData(trainerId, (data) => ({
      ...data,
      assignedMembers: data.assignedMembers.filter((id) => id !== memberId),
    }));
  },

  getFollowUps(trainerId, lang = "fa") {
    const items = getTrainerData(trainerId).followUps || [];
    if (lang !== "en") return items;
    return items.map((item) => ({
      ...item,
      title: item.titleEn || translateText(item.title, lang),
      note: item.noteEn || translateText(item.note, lang),
    }));
  },

  getAvailability(trainerId) {
    return getTrainerData(trainerId).availability || [];
  },
};
