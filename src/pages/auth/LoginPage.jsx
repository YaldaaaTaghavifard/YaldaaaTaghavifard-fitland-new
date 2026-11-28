import { Link, useNavigate } from "react-router-dom";
import { Dumbbell, LockKeyhole, Mail } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t, isRtl } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const result = login(email, password);

    if (!result.success) {
      setError(
        isRtl
          ? result.message
          : "Invalid email or password. Try one of the demo accounts below."
      );
      return;
    }

    navigate(
      result.user.role === "admin"
        ? "/admin"
        : result.user.role === "trainer"
        ? "/trainer"
        : "/member"
    );
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <Dumbbell size={30} />
        </div>
        <h1>{t("loginTitle")}</h1>
        <p>{t("loginSubtitle")}</p>

        <form onSubmit={handleSubmit}>
          <label>{t("emailLabel")}</label>
          <div className="auth-input">
            <Mail size={18} />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("emailPlaceholder")}
            />
          </div>

          <label>{t("passwordLabel")}</label>
          <div className="auth-input">
            <LockKeyhole size={18} />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t("passwordPlaceholder")}
            />
          </div>

          <div style={{ textAlign: isRtl ? "left" : "right", marginTop: "4px" }}>
            <Link
              to="/forgot-password"
              style={{ fontSize: "12.5px", color: "var(--primary)", fontWeight: 600 }}
            >
              {t("forgotPasswordLinkText")}
            </Link>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button className="primary-button" type="submit">
            {t("loginButton")}
          </button>
        </form>

        <div className="auth-bottom">
          {t("noAccountText")}{" "}
          <Link to="/register">{t("registerLinkText")}</Link>
        </div>

        <div className="demo-accounts">
          <strong>{t("demoAccountsTitle")}</strong>
          <p>{t("demoMember")}</p>
          <p>{t("demoTrainer")}</p>
          <p>{t("demoAdmin")}</p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
