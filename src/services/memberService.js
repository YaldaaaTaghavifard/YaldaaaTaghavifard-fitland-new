import { initialMemberData } from "../data/memberSeed";

const MEMBER_DATA_KEY = "fitland_member_data";

const GOAL_TRANSLATIONS = {
  "کاهش وزن": "Weight Loss",
  "افزایش قدرت و عضله‌سازی": "Strength & Muscle Building",
  "افزایش استقامت": "Endurance Improvement",
  "حفظ تناسب اندام": "Maintain Fitness",
  "سلامت عمومی و فعالیت بیشتر": "General Health & Active Lifestyle",
};

function readAllData() {
  const savedData = localStorage.getItem(MEMBER_DATA_KEY);

  if (!savedData) {
    localStorage.setItem(MEMBER_DATA_KEY, JSON.stringify(initialMemberData));
    return initialMemberData;
  }

  try {
    return JSON.parse(savedData);
  } catch {
    localStorage.setItem(MEMBER_DATA_KEY, JSON.stringify(initialMemberData));
    return initialMemberData;
  }
}

function saveAllData(data) {
  localStorage.setItem(MEMBER_DATA_KEY, JSON.stringify(data));
}

function localizeMember(member, seed, lang) {
  if (!member) return null;
  if (lang !== "en") return member;

  const profile = member.profile || {};
  const seedProfile = seed?.profile || {};
  const translatedGoal =
    GOAL_TRANSLATIONS[profile.goal] ||
    profile.goalEn ||
    seedProfile.goalEn ||
    profile.goal;

  return {
    ...member,
    profile: {
      ...profile,
      fullName:
        profile.fullName === seedProfile.fullName
          ? seedProfile.fullNameEn
          : profile.fullNameEn || profile.fullName,
      city:
        profile.city === seedProfile.city
          ? seedProfile.cityEn
          : profile.cityEn || profile.city,
      goal: translatedGoal,
      rawGoal: profile.goal,
    },
    membership: member.membership
      ? {
          ...member.membership,
          planName:
            member.membership.planNameEn ||
            seed?.membership?.planNameEn ||
            member.membership.planName,
        }
      : null,
    payments: (member.payments || []).map((p) => {
      const sp = seed?.payments?.find((x) => x.id === p.id);
      return {
        ...p,
        title: p.titleEn || sp?.titleEn || p.title,
        method: p.methodEn || sp?.methodEn || p.method,
      };
    }),
    bookings: (member.bookings || []).map((b) => {
      const sb = seed?.bookings?.find((x) => x.id === b.id);
      return {
        ...b,
        title: b.titleEn || sb?.titleEn || b.title,
        trainerName: b.trainerNameEn || sb?.trainerNameEn || b.trainerName,
      };
    }),
    activities: (member.activities || []).map((a) => {
      const sa = seed?.activities?.find((x) => x.id === a.id);
      return {
        ...a,
        title: a.titleEn || sa?.titleEn || a.title,
        description: a.descriptionEn || sa?.descriptionEn || a.description,
      };
    }),
  };
}

export const memberService = {
  getMember(memberId, lang = "fa") {
    const data = readAllData();
    const raw = data[memberId] || initialMemberData["member-1"] || null;
    const seed = initialMemberData[memberId] || initialMemberData["member-1"];
    return localizeMember(raw, seed, lang);
  },

  getProfile(memberId, lang = "fa") {
    return this.getMember(memberId, lang)?.profile || null;
  },

  updateProfile(memberId, updatedProfile, lang = "fa") {
    const data = readAllData();

    if (!data[memberId]) {
      return {
        success: false,
        message:
          lang === "en" ? "Member profile not found." : "اطلاعات عضو پیدا نشد.",
      };
    }

    data[memberId].profile = {
      ...data[memberId].profile,
      ...updatedProfile,
    };

    saveAllData(data);

    return {
      success: true,
      data: data[memberId].profile,
      message:
        lang === "en"
          ? "Profile changes saved successfully."
          : "اطلاعات پروفایل ذخیره شد.",
    };
  },

  getMembership(memberId, lang = "fa") {
    return this.getMember(memberId, lang)?.membership || null;
  },

  getPayments(memberId, lang = "fa") {
    return this.getMember(memberId, lang)?.payments || [];
  },

  getBookings(memberId, lang = "fa") {
    return this.getMember(memberId, lang)?.bookings || [];
  },

  getActivities(memberId, lang = "fa") {
    return this.getMember(memberId, lang)?.activities || [];
  },
};