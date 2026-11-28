import { Link, useNavigate } from "react-router-dom";
import { UserRound, Mail, Phone, LockKeyhole, UserCheck, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { t, isRtl } = useLanguage();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "member",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!/^09\d{9}$/.test(form.phone)) {
      setError(
        isRtl
          ? "شماره موبایل باید ۱۱ رقم و با 09 شروع شود."
          : "Phone number must be 11 digits starting with 09."
      );
      return;
    }

    if (form.password.length < 6) {
      setError(
        isRtl
          ? "رمز عبور باید حداقل ۶ کاراکتر باشد."
          : "Password must be at least 6 characters long."
      );
      return;
    }

    const result = register(form);

    if (!result.success) {
      setError(
        isRtl
          ? result.message
          : "Registration failed. This email may already be in use."
      );
      return;
    }

    navigate(form.role === "trainer" ? "/trainer" : "/member");
  };

  return (
    <div className="auth-page">
      <div className="auth-card register-card">
        <div className="auth-logo">
          <UserRound size={30} />
        </div>
        <h1>{t("registerTitle")}</h1>
        <p>{t("registerSubtitle")}</p>

        <form onSubmit={handleSubmit}>
          <label>{t("nameLabel")}</label>
          <div className="auth-input">
            <UserRound size={18} />
            <input
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder={t("namePlaceholder")}
            />
          </div>

          <label>{t("emailLabel")}</label>
          <div className="auth-input">
            <Mail size={18} />
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder={t("emailPlaceholder")}
            />
          </div>

          <label>{t("phoneLabel")}</label>
          <div className="auth-input">
            <Phone size={18} />
            <input
              name="phone"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder={t("phonePlaceholder")}
            />
          </div>

          <label>{t("passwordLabel")}</label>
          <div className="auth-input">
            <LockKeyhole size={18} />
            <input
              name="password"
              type="password"
              required
              value={form.password}
              onChange={handleChange}
              placeholder={t("passwordPlaceholder")}
            />
          </div>

          <label>{t("accountTypeLabel")}</label>
          <div className="auth-input auth-select-wrapper">
            <UserCheck size={18} />
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="auth-select"
            >
              <option value="member">{t("roleMember")}</option>
              <option value="trainer">{t("roleTrainer")}</option>
            </select>
            <ChevronDown size={16} className="auth-select-arrow" />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button className="primary-button" type="submit">
            {t("registerButton")}
          </button>
        </form>

        <div className="auth-bottom">
          {t("haveAccountText")}{" "}
          <Link to="/login">{t("loginLinkText")}</Link>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
