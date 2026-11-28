import { useMemo, useState } from "react";
import {
  Activity,
  Plus,
  Scale,
  Ruler,
  Trash2,
  TrendingUp,
  Info,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { fitnessService } from "../../services/fitnessService";

const initialForm = {
  date: new Date().toISOString().slice(0, 10),
  weight: "",
  height: "",
  waist: "",
  arm: "",
  chest: "",
  thigh: "",
  notes: "",
};

export default function MemberMeasurements() {
  const auth = useAuth();
  const { language, isRtl } = useLanguage();
  const memberId = auth.user?.id || auth.currentUser?.id || "member-1";

  const measurementFields = useMemo(
    () => [
      { key: "weight", label: isRtl ? "وزن" : "Weight", unit: isRtl ? "کیلوگرم" : "kg" },
      { key: "height", label: isRtl ? "قد" : "Height", unit: isRtl ? "سانتی‌متر" : "cm" },
      { key: "waist", label: isRtl ? "دور کمر" : "Waist", unit: isRtl ? "سانتی‌متر" : "cm" },
      { key: "arm", label: isRtl ? "دور بازو" : "Arm", unit: isRtl ? "سانتی‌متر" : "cm" },
      { key: "chest", label: isRtl ? "دور سینه" : "Chest", unit: isRtl ? "سانتی‌متر" : "cm" },
      { key: "thigh", label: isRtl ? "دور ران" : "Thigh", unit: isRtl ? "سانتی‌متر" : "cm" },
    ],
    [isRtl]
  );

  function formatDateLocalized(date) {
    if (!date) return "—";
    return new Intl.DateTimeFormat(isRtl ? "fa-IR" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(`${date}T12:00:00`));
  }

  function formatValue(value) {
    return new Intl.NumberFormat(isRtl ? "fa-IR" : "en-US", {
      maximumFractionDigits: 1,
    }).format(Number(value));
  }

  const [records, setRecords] = useState(() =>
    fitnessService.getMeasurements(memberId, language)
  );

  const [form, setForm] = useState(initialForm);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [chartMetric, setChartMetric] = useState("weight");
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const sortedRecords = useMemo(
    () => [...records].sort((a, b) => a.date.localeCompare(b.date)),
    [records]
  );

  const latest = sortedRecords[sortedRecords.length - 1];
  const previous = sortedRecords[sortedRecords.length - 2];

  const chartData = useMemo(
    () =>
      sortedRecords
        .map((record) => ({
          date: record.date,
          label: new Intl.DateTimeFormat(isRtl ? "fa-IR" : "en-US", {
            month: "short",
            day: "numeric",
          }).format(new Date(`${record.date}T12:00:00`)),
          value: Number(record[chartMetric]),
        }))
        .filter((item) => Number.isFinite(item.value) && item.value > 0),
    [sortedRecords, chartMetric, isRtl]
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const numericFields = ["weight", "height", "waist", "arm", "chest", "thigh"];

    for (const key of numericFields) {
      const value = Number(form[key]);

      if (!Number.isFinite(value) || value <= 0) {
        setError(
          isRtl
            ? "لطفاً تمام اندازه‌ها را با عدد معتبر و بزرگ‌تر از صفر وارد کن."
            : "Please enter valid positive numbers for all body measurements."
        );
        return;
      }
    }

    if (!form.date) {
      setError(
        isRtl ? "تاریخ اندازه‌گیری را انتخاب کن." : "Please select a measurement date."
      );
      return;
    }

    const duplicate = records.some((item) => item.date === form.date);

    if (duplicate) {
      setError(
        isRtl
          ? "برای این تاریخ قبلاً اندازه‌گیری ثبت شده است."
          : "A measurement entry already exists for this date."
      );
      return;
    }

    const result = fitnessService.addMeasurement(memberId, {
      ...form,
      weight: Number(form.weight),
      height: Number(form.height),
      waist: Number(form.waist),
      arm: Number(form.arm),
      chest: Number(form.chest),
      thigh: Number(form.thigh),
    });

    if (!result.success) {
      setError(
        isRtl ? "ثبت اندازه‌گیری انجام نشد." : "Failed to save body measurement."
      );
      return;
    }

    setRecords(fitnessService.getMeasurements(memberId, language));
    setForm(initialForm);
    setShowForm(false);
    setMessage(
      isRtl
        ? "اندازه‌گیری جدید با موفقیت ثبت شد."
        : "New body measurement logged successfully."
    );
  }

  function handleDelete(id) {
    if (deleteConfirmId !== id) {
      setDeleteConfirmId(id);
      return;
    }

    const result = fitnessService.deleteMeasurement(memberId, id);

    if (result.success) {
      setRecords(fitnessService.getMeasurements(memberId, language));
      setMessage(isRtl ? "اندازه‌گیری حذف شد." : "Measurement record deleted.");
    }
    setDeleteConfirmId(null);
  }

  function getDifference(current, old) {
    if (current == null || old == null) return null;
    return Number(current) - Number(old);
  }

  const weightDifference =
    latest && previous ? getDifference(latest.weight, previous.weight) : null;

  return (
    <div className="fitness-page">
      <div className="fitness-page-heading">
        <div>
          <span className="member-eyebrow">
            {isRtl ? "پیگیری پیشرفت" : "Progress Tracking"}
          </span>
          <h1>{isRtl ? "اندازه‌گیری بدن" : "Body Measurements"}</h1>
          <p>
            {isRtl
              ? "سوابق اندازه‌گیری و تغییرات خود را ثبت و بررسی کن."
              : "Log your body metrics and track visual progress trends over time."}
          </p>
        </div>

        <button
          type="button"
          className="member-primary-button"
          onClick={() => {
            setShowForm((current) => !current);
            setError("");
            setMessage("");
          }}
        >
          <Plus size={18} />
          {isRtl ? "ثبت اندازه‌گیری" : "Log Measurement"}
        </button>
      </div>

      {message && <div className="measurement-message success">{message}</div>}
      {error && <div className="measurement-message error">{error}</div>}

      {showForm && (
        <section className="fitness-content-card">
          <div className="fitness-section-title">
            <div>
              <h2>{isRtl ? "اندازه‌گیری جدید" : "New Measurement Entry"}</h2>
              <p>
                {isRtl
                  ? "اطلاعات را با دقت وارد کن."
                  : "Enter your latest measurements accurately."}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="measurement-form-grid">
              <label>
                {isRtl ? "تاریخ اندازه‌گیری" : "Measurement Date"}
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </label>

              {measurementFields.map((field) => (
                <label key={field.key}>
                  {field.label} ({field.unit})
                  <input
                    type="number"
                    name={field.key}
                    value={form[field.key]}
                    onChange={handleChange}
                    min="0.1"
                    step="0.1"
                    placeholder={
                      isRtl ? `مقدار ${field.label}` : `Enter ${field.label}`
                    }
                    required
                  />
                </label>
              ))}

              <label className="measurement-notes-field">
                {isRtl ? "توضیحات" : "Notes"}
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows="3"
                  placeholder={isRtl ? "توضیحات اختیاری..." : "Optional notes..."}
                />
              </label>
            </div>

            <div className="measurement-form-actions">
              <button type="submit" className="member-primary-button">
                <Plus size={17} />
                {isRtl ? "ثبت اطلاعات" : "Save Entry"}
              </button>

              <button
                type="button"
                className="measurement-cancel-button"
                onClick={() => setShowForm(false)}
              >
                {isRtl ? "انصراف" : "Cancel"}
              </button>
            </div>
          </form>
        </section>
      )}

      <div className="measurement-summary-grid">
        <div className="measurement-summary-card">
          <div className="measurement-summary-icon">
            <Scale size={23} />
          </div>
          <span>{isRtl ? "آخرین وزن ثبت‌شده" : "Latest Recorded Weight"}</span>
          <strong>
            {latest
              ? `${formatValue(latest.weight)} ${isRtl ? "کیلوگرم" : "kg"}`
              : "—"}
          </strong>
          <small>
            {latest
              ? formatDateLocalized(latest.date)
              : isRtl
              ? "هنوز ثبت نشده"
              : "Not recorded yet"}
          </small>
        </div>

        <div className="measurement-summary-card">
          <div className="measurement-summary-icon">
            <Ruler size={23} />
          </div>
          <span>{isRtl ? "آخرین دور کمر" : "Latest Waist Size"}</span>
          <strong>
            {latest
              ? `${formatValue(latest.waist)} ${isRtl ? "سانتی‌متر" : "cm"}`
              : "—"}
          </strong>
          <small>
            {isRtl ? "بر اساس آخرین اندازه‌گیری" : "From your most recent log"}
          </small>
        </div>

        <div className="measurement-summary-card">
          <div className="measurement-summary-icon">
            <Activity size={23} />
          </div>
          <span>{isRtl ? "تعداد اندازه‌گیری‌ها" : "Total Logs"}</span>
          <strong>{formatValue(records.length)}</strong>
          <small>{isRtl ? "سوابق ذخیره‌شده" : "Saved measurement entries"}</small>
        </div>

        <div className="measurement-summary-card">
          <div className="measurement-summary-icon">
            <TrendingUp size={23} />
          </div>
          <span>
            {isRtl
              ? "تغییر وزن نسبت به رکورد قبل"
              : "Weight Change vs. Previous"}
          </span>
          <strong>
            {weightDifference == null
              ? "—"
              : `${weightDifference > 0 ? "+" : ""}${formatValue(
                  weightDifference
                )} ${isRtl ? "کیلوگرم" : "kg"}`}
          </strong>
          <small>
            {isRtl
              ? "فقط مقایسه دو رکورد آخر"
              : "Comparing latest two entries"}
          </small>
        </div>
      </div>

      <section className="fitness-content-card">
        <div className="fitness-section-title">
          <div>
            <h2>{isRtl ? "نمودار تغییرات" : "Progress Chart"}</h2>
            <p>
              {isRtl
                ? "روند اندازه‌گیری‌های ثبت‌شده در طول زمان"
                : "Visual trend of your recorded body measurements"}
            </p>
          </div>
        </div>

        <div className="measurement-chart-controls">
          <label htmlFor="chartMetric">
            {isRtl ? "شاخص موردنظر:" : "Selected Metric:"}
          </label>

          <select
            id="chartMetric"
            value={chartMetric}
            onChange={(event) => setChartMetric(event.target.value)}
          >
            {measurementFields.map((field) => (
              <option key={field.key} value={field.key}>
                {field.label}
              </option>
            ))}
          </select>
        </div>

        {chartData.length >= 2 ? (
          <div className="measurement-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid
                  stroke="var(--border-color)"
                  strokeDasharray="4 4"
                />

                <XAxis
                  dataKey="label"
                  stroke="var(--text-secondary)"
                  tick={{ fontSize: 11 }}
                />

                <YAxis
                  stroke="var(--text-secondary)"
                  tick={{ fontSize: 11 }}
                  domain={["auto", "auto"]}
                />

                <Tooltip
                  formatter={(value) => [value, isRtl ? "مقدار" : "Value"]}
                  labelFormatter={(label) =>
                    isRtl ? `تاریخ: ${label}` : `Date: ${label}`
                  }
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "12px",
                    color: "var(--text-primary)",
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#ff6b35"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="fitness-empty compact">
            {isRtl
              ? "برای نمایش نمودار، حداقل دو اندازه‌گیری معتبر از این شاخص ثبت کن."
              : "Log at least two valid entries for this metric to display the trend chart."}
          </div>
        )}
      </section>

      <section className="fitness-content-card">
        <div className="fitness-section-title">
          <div>
            <h2>{isRtl ? "تاریخچه اندازه‌گیری‌ها" : "Measurement History"}</h2>
            <p>{isRtl ? "تمام سوابق ثبت‌شده شما" : "All recorded check-ins"}</p>
          </div>
        </div>

        <div className="member-table-wrapper">
          <table className="member-table measurement-table">
            <thead>
              <tr>
                <th>{isRtl ? "تاریخ" : "Date"}</th>
                <th>{isRtl ? "وزن" : "Weight"}</th>
                <th>{isRtl ? "قد" : "Height"}</th>
                <th>{isRtl ? "دور کمر" : "Waist"}</th>
                <th>{isRtl ? "دور بازو" : "Arm"}</th>
                <th>{isRtl ? "دور سینه" : "Chest"}</th>
                <th>{isRtl ? "دور ران" : "Thigh"}</th>
                <th>{isRtl ? "عملیات" : "Action"}</th>
              </tr>
            </thead>

            <tbody>
              {[...sortedRecords].reverse().map((record) => (
                <tr key={record.id}>
                  <td>{formatDateLocalized(record.date)}</td>
                  <td>
                    {formatValue(record.weight)} {isRtl ? "کیلوگرم" : "kg"}
                  </td>
                  <td>
                    {formatValue(record.height)} {isRtl ? "سانتی‌متر" : "cm"}
                  </td>
                  <td>{formatValue(record.waist)}</td>
                  <td>{formatValue(record.arm)}</td>
                  <td>{formatValue(record.chest)}</td>
                  <td>{formatValue(record.thigh)}</td>
                  <td>
                    <button
                      type="button"
                      className="measurement-delete-button"
                      onClick={() => handleDelete(record.id)}
                      title={
                        deleteConfirmId === record.id
                          ? isRtl
                            ? "کلیک مجدد برای تأیید حذف"
                            : "Click again to confirm deletion"
                          : isRtl
                          ? "حذف اندازه‌گیری"
                          : "Delete entry"
                      }
                      style={
                        deleteConfirmId === record.id
                          ? {
                              background: "var(--danger)",
                              color: "#fff",
                              padding: "0 8px",
                              width: "auto",
                            }
                          : undefined
                      }
                    >
                      {deleteConfirmId === record.id ? (
                        isRtl ? (
                          "تأیید حذف"
                        ) : (
                          "Confirm"
                        )
                      ) : (
                        <Trash2 size={16} />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {records.length === 0 && (
          <div className="fitness-empty compact">
            {isRtl
              ? "هنوز اندازه‌گیری ثبت نشده است."
              : "No body measurements logged yet."}
          </div>
        )}
      </section>

      <div className="fitness-note">
        <Info size={18} />
        <p>
          {isRtl
            ? "تغییرات وزن و اندازه‌های بدن به‌تنهایی نشان‌دهنده سلامت یا کیفیت پیشرفت نیستند. این نمودار فقط اطلاعات ثبت‌شده را نمایش می‌دهد."
            : "Weight and body dimension changes alone are not a complete indicator of overall health. This chart visualizes your logged entries only."}
        </p>
      </div>
    </div>
  );
}