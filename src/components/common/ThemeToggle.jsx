import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ showLabel = false, className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const { isRtl } = useLanguage();
  const isDark = theme === "dark";

  const ariaText = isDark
    ? isRtl
      ? "فعال کردن تم روشن"
      : "Switch to light mode"
    : isRtl
    ? "فعال کردن تم تاریک"
    : "Switch to dark mode";

  return (
    <button
      type="button"
      className={`theme-toggle-btn ${className}`}
      onClick={toggleTheme}
      aria-label={ariaText}
      title={ariaText}
    >
      <span className="theme-toggle-icon">
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </span>

      {showLabel && (
        <span className="theme-toggle-label">
          {isDark
            ? isRtl
              ? "حالت روشن"
              : "Light Mode"
            : isRtl
            ? "حالت تاریک"
            : "Dark Mode"}
        </span>
      )}
    </button>
  );
}