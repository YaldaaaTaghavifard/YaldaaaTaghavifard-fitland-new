import { useEffect, useState } from "react";
import { Save, UserRound, Mail, Phone, MapPin, Target } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { memberService } from "../../services/memberService";

const emptyProfile = {
  fullName: "",
  email: "",
  phone: "",
  birthDate: "",
  city: "",
  goal: "",
};

const GOAL_OPTIONS = [
  { value: "کاهش وزن", labelFa: "کاهش وزن", labelEn: "Weight Loss" },
  {
    value: "افزایش قدرت و عضله‌سازی",
    labelFa: "افزایش قدرت و عضله‌سازی",
    labelEn: "Strength & Muscle Building",
  },
  { value: "افزایش استقامت", labelFa: "افزایش استقامت", labelEn: "Endurance Improvement" },
  { value: "حفظ تناسب اندام", labelFa: "حفظ تناسب اندام", labelEn: "Maintain Fitness" },
  {
    value: "سلامت عمومی و فعالیت بیشتر",
    labelFa: "سلامت عمومی و فعالیت بیشتر",
    labelEn: "General Health & Active Lifestyle",
  },
];

export default function MemberProfile() {
  const { user } = useAuth();
  const { language, isRtl } = useLanguage();
  const memberId = user?.id || "member-1";

  const [formData, setFormData] = useState(emptyProfile);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const profile = memberService.getProfile(memberId, language);

    if (profile) {
      setFormData({
        ...emptyProfile,
        ...profile,
        goal: profile.rawGoal || profile.goal || "",
      });
    }
  }, [memberId, language]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.fullName.trim()) {
      setError(
        isRtl
          ? "نام و نام خانوادگی را وارد کن."
          : "Please enter your full name."
      );
      return;
    }

    if (!/^09\d{9}$/.test(formData.phone)) {
      setError(
        isRtl
          ? "شماره موبایل باید با 09 شروع شود و ۱۱ رقم داشته باشد."
          : "Phone number must start with 09 and be 11 digits."
      );
      return;
    }

    const result = memberService.updateProfile(
      memberId,
      {
        ...formData,
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        city: formData.city.trim(),
        goal: formData.goal.trim(),
      },
      language
    );

    if (!result.success) {
      setError(result.message);
      return;
    }

    setMessage(result.message);
  }

  return (
    <div className="member-page">
      <div className="member-page-heading">
        <div>
          <span className="member-eyebrow">
            {isRtl ? "حساب کاربری" : "Account Settings"}
          </span>
          <h1>{isRtl ? "پروفایل من" : "My Profile"}</h1>
          <p>
            {isRtl
              ? "اطلاعات شخصی و هدف ورزشی خود را مدیریت کن."
              : "Manage your personal details and primary fitness goal."}
          </p>
        </div>
      </div>

      <section className="member-panel-card member-profile-card">
        <div className="member-profile-heading">
          <div className="member-profile-avatar">
            <UserRound size={32} />
          </div>

          <div>
            <h2>{isRtl ? "اطلاعات شخصی" : "Personal Information"}</h2>
            <p>
              {isRtl
                ? "اطلاعات خود را بررسی و در صورت نیاز ویرایش کن."
                : "Review and update your account details anytime."}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="member-profile-form">
          <div className="member-form-grid">
            <label className="member-form-field">
              <span>
                <UserRound size={16} />
                {isRtl ? "نام و نام خانوادگی" : "Full Name"}
              </span>

              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder={isRtl ? "مثلاً علی رضایی" : "e.g., Ali Rezaei"}
                required
              />
            </label>

            <label className="member-form-field">
              <span>
                <Mail size={16} />
                {isRtl ? "ایمیل" : "Email Address"}
              </span>

              <input
                type="email"
                name="email"
                value={formData.email}
                readOnly
                disabled
              />

              <small>
                {isRtl
                  ? "ایمیل حساب در این نسخه قابل تغییر نیست."
                  : "Account email cannot be modified in this demo version."}
              </small>
            </label>

            <label className="member-form-field">
              <span>
                <Phone size={16} />
                {isRtl ? "شماره موبایل" : "Mobile Number"}
              </span>

              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="09123456789"
                inputMode="numeric"
                required
              />
            </label>

            <label className="member-form-field">
              <span>
                <UserRound size={16} />
                {isRtl ? "تاریخ تولد" : "Date of Birth"}
              </span>

              <input
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
                placeholder={isRtl ? "مثلاً 1382-05-12" : "e.g., 2003-08-03"}
              />
            </label>

            <label className="member-form-field">
              <span>
                <MapPin size={16} />
                {isRtl ? "شهر" : "City"}
              </span>

              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder={isRtl ? "شهر محل سکونت" : "Your city"}
              />
            </label>

            <label className="member-form-field">
              <span>
                <Target size={16} />
                {isRtl ? "هدف ورزشی" : "Fitness Goal"}
              </span>

              <select
                name="goal"
                value={formData.goal}
                onChange={handleChange}
              >
                <option value="">
                  {isRtl ? "انتخاب هدف" : "Select a goal"}
                </option>
                {GOAL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {isRtl ? opt.labelFa : opt.labelEn}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {error && <div className="member-form-message error">{error}</div>}

          {message && (
            <div className="member-form-message success">{message}</div>
          )}

          <div className="member-form-actions">
            <button type="submit" className="member-primary-button">
              <Save size={18} />
              {isRtl ? "ذخیره تغییرات" : "Save Changes"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}