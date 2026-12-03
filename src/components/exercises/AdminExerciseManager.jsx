import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Edit3,
  Archive,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Film,
  Link2,
  X,
} from "lucide-react";
import { exerciseService } from "../../services/exerciseService";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import ExerciseMotionViewer from "./ExerciseMotionViewer";

const EMPTY_FORM = {
  id: null,
  nameFa: "",
  nameEn: "",
  descriptionFa: "",
  descriptionEn: "",
  primaryMuscles: ["chest"],
  secondaryMuscles: [],
  equipment: ["dumbbell"],
  difficulty: "beginner",
  bodyPart: "upper",
  sportDiscipline: "bodybuilding",
  exerciseType: "compound",
  motionPattern: "press_horizontal",
  animationUrl: "",
  thumbnailUrl: "",
  tutorialUrl: "",
  startingPositionFa: "",
  startingPositionEn: "",
  instructionsFa: "",
  instructionsEn: "",
  commonMistakesFa: "",
  commonMistakesEn: "",
  safetyNotesFa: "",
  safetyNotesEn: "",
};

const MOTION_PATTERNS = [
  { id: "press_horizontal", labelFa: "پرس افقی (سینه)", labelEn: "Horizontal Press" },
  { id: "pull_vertical", labelFa: "کشش عمودی (لت / بارفیکس)", labelEn: "Vertical Pull" },
  { id: "pull_horizontal", labelFa: "کشش افقی (قایقی / خم)", labelEn: "Horizontal Row" },
  { id: "press_vertical", labelFa: "پرس یا نشر شانه", labelEn: "Overhead / Deltoid Raise" },
  { id: "arm_curl", labelFa: "خم کردن آرنج (جلو بازو)", labelEn: "Elbow Flexion (Curl)" },
  { id: "arm_extension", labelFa: "باز کردن آرنج (پشت بازو)", labelEn: "Elbow Extension (Triceps)" },
  { id: "squat_lunge", labelFa: "اسکوات / لانج / پرس پا", labelEn: "Squat / Lunge / Leg Press" },
  { id: "hip_hinge", labelFa: "لولای لگن / هیپ تراست", labelEn: "Hip Hinge / Bridge" },
  { id: "core_hold_flex", labelFa: "ثبات و کرانچ میان‌تنه", labelEn: "Core Plank / Flexion" },
  { id: "fullbody_dynamic", labelFa: "حرکت تمام‌بدن پویا", labelEn: "Full Body Dynamic" },
];

export default function AdminExerciseManager() {
  const { user } = useAuth();
  const { isRtl, language, formatNumber } = useLanguage();
  const actorRole = user?.role || "member";

  const [exercises, setExercises] = useState(() =>
    exerciseService.getAllExercises({ includeInactive: true })
  );
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // "all" | "active" | "archived"
  const [notice, setNotice] = useState({ type: "", text: "" });
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const reload = () => {
    setExercises(exerciseService.getAllExercises({ includeInactive: true }));
  };

  useEffect(() => {
    window.addEventListener("fitland_data_change", reload);
    return () => window.removeEventListener("fitland_data_change", reload);
  }, []);

  const flashNotice = (type, text) => {
    setNotice({ type, text });
    setTimeout(() => setNotice({ type: "", text: "" }), 4000);
  };

  const { taxonomy } = exerciseService;

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return exercises.filter((ex) => {
      if (statusFilter === "active" && ex.isActive === false) return false;
      if (statusFilter === "archived" && ex.isActive !== false) return false;
      if (!term) return true;
      return (
        ex.nameFa?.toLowerCase().includes(term) ||
        ex.nameEn?.toLowerCase().includes(term) ||
        ex.id?.toLowerCase().includes(term)
      );
    });
  }, [exercises, search, statusFilter]);

  const openAddModal = () => {
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (ex) => {
    setForm({
      id: ex.id,
      nameFa: ex.nameFa || "",
      nameEn: ex.nameEn || "",
      descriptionFa: ex.descriptionFa || "",
      descriptionEn: ex.descriptionEn || "",
      primaryMuscles: ex.primaryMuscles?.length ? ex.primaryMuscles : ["chest"],
      secondaryMuscles: ex.secondaryMuscles || [],
      equipment: ex.equipment?.length ? ex.equipment : ["bodyweight"],
      difficulty: ex.difficulty || "beginner",
      bodyPart: ex.bodyPart || "upper",
      sportDiscipline: ex.sportDiscipline || "fitness",
      exerciseType: ex.exerciseType || "compound",
      motionPattern: ex.motionPattern || "press_horizontal",
      animationUrl: ex.animationUrl || "",
      thumbnailUrl: ex.thumbnailUrl || "",
      tutorialUrl: ex.tutorialUrl || "",
      startingPositionFa: ex.startingPositionFa || "",
      startingPositionEn: ex.startingPositionEn || "",
      instructionsFa: (ex.instructionsFa || []).join("\n"),
      instructionsEn: (ex.instructionsEn || []).join("\n"),
      commonMistakesFa: (ex.commonMistakesFa || []).join("\n"),
      commonMistakesEn: (ex.commonMistakesEn || []).join("\n"),
      safetyNotesFa: ex.safetyNotesFa || "",
      safetyNotesEn: ex.safetyNotesEn || "",
    });
    setModalOpen(true);
  };

  const toggleArrayValue = (field, val) => {
    setForm((prev) => {
      const curr = prev[field] || [];
      const exists = curr.includes(val);
      const next = exists ? curr.filter((x) => x !== val) : [...curr, val];
      return { ...prev, [field]: next };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.nameFa.trim() || !form.nameEn.trim()) {
      flashNotice(
        "error",
        isRtl
          ? "نام فارسی و انگلیسی حرکت الزامی است."
          : "Persian and English names are required."
      );
      return;
    }

    const res = form.id
      ? exerciseService.updateExercise(form.id, form, actorRole, language)
      : exerciseService.addExercise(form, actorRole, language);

    if (!res.success) {
      flashNotice("error", res.message);
      return;
    }

    reload();
    setModalOpen(false);
    flashNotice(
      "success",
      form.id
        ? isRtl
          ? `حرکت «${form.nameFa}» با موفقیت ویرایش شد.`
          : `Updated "${form.nameEn}" successfully.`
        : isRtl
        ? `حرکت جدید «${form.nameFa}» به کتابخانه اضافه شد.`
        : `Added "${form.nameEn}" to library.`
    );
  };

  const handleToggleArchive = (ex) => {
    const res = exerciseService.toggleArchiveExercise(ex.id, actorRole, language);
    if (!res.success) {
      flashNotice("error", res.message);
      return;
    }
    reload();
    flashNotice(
      "success",
      res.isActive
        ? isRtl
          ? `حرکت «${ex.nameFa}» مجدداً فعال شد.`
          : `Restored "${ex.nameEn}".`
        : isRtl
        ? `حرکت «${ex.nameFa}» آرشیو (غیرفعال) شد؛ برنامه‌های تمرینی قبلی بدون خطا حفظ می‌شوند.`
        : `Archived "${ex.nameEn}" safely; historical workout plans remain intact.`
    );
  };

  const activeCount = exercises.filter((e) => e.isActive !== false).length;
  const archivedCount = exercises.length - activeCount;
  const withVideoCount = exercises.filter((e) => Boolean(e.tutorialUrl?.trim())).length;

  return (
    <div>
      <div className="dashboard-welcome">
        <h2>
          {isRtl
            ? "مدیریت کتابخانه حرکات ورزشی"
            : "Exercise Library Management"}
        </h2>
        <p>
          {isRtl
            ? "افزودن، ویرایش، ثبت رسانه متحرک (GIF/MP4) و لینک آموزش، و آرشیو امن حرکات بدون آسیب به برنامه‌های تمرینی قبلی."
            : "Add, edit, attach GIF/MP4 media and tutorial URLs, and non-destructively archive movements without breaking historical plans."}
        </p>
      </div>

      <div className="dashboard-stats" style={{ marginBottom: "1.25rem" }}>
        <article className="stat-card">
          <span>{isRtl ? "کل حرکات ثبت‌شده" : "Total Exercises"}</span>
          <strong>{formatNumber(exercises.length)}</strong>
        </article>
        <article className="stat-card">
          <span>{isRtl ? "حرکات فعال (قابل انتخاب مربی)" : "Active for Trainers"}</span>
          <strong>{formatNumber(activeCount)}</strong>
        </article>
        <article className="stat-card">
          <span>{isRtl ? "آرشیوشده (حفظ برنامه‌های قبلی)" : "Archived (Non-Destructive)"}</span>
          <strong>{formatNumber(archivedCount)}</strong>
        </article>
        <article className="stat-card">
          <span>{isRtl ? "دارای لینک آموزش رسمی" : "With Tutorial Link"}</span>
          <strong>{formatNumber(withVideoCount)}</strong>
        </article>
      </div>

      {notice.text && (
        <div
          className={`p2-toast-inline ${notice.type === "error" ? "is-error" : ""}`}
          style={{ marginBottom: 16 }}
        >
          {notice.type === "error" ? (
            <AlertCircle size={16} />
          ) : (
            <CheckCircle2 size={16} />
          )}
          <span>{notice.text}</span>
        </div>
      )}

      <div className="exlib-admin-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isRtl
                ? "جست‌وجوی نام فارسی، انگلیسی یا شناسه حرکت..."
                : "Search by Persian name, English name, or ID..."
            }
          />
        </div>

        <select
          className="p2-status-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">{isRtl ? "همه وضعیت‌ها" : "All Statuses"}</option>
          <option value="active">{isRtl ? "فقط حرکات فعال" : "Active Only"}</option>
          <option value="archived">{isRtl ? "فقط آرشیوشده" : "Archived Only"}</option>
        </select>

        <button type="button" className="btn btn-primary btn-sm" onClick={openAddModal}>
          <Plus size={16} />
          <span>{isRtl ? "افزودن حرکت جدید" : "Add New Exercise"}</span>
        </button>
      </div>

      <div className="member-table-wrapper">
        <table className="member-table">
          <thead>
            <tr>
              <th>{isRtl ? "نام حرکت" : "Exercise"}</th>
              <th>{isRtl ? "عضله هدف" : "Primary Muscle"}</th>
              <th>{isRtl ? "وسیله" : "Equipment"}</th>
              <th>{isRtl ? "رسانه / آموزش" : "Media & Tutorial"}</th>
              <th>{isRtl ? "وضعیت" : "Status"}</th>
              <th>{isRtl ? "عملیات" : "Actions"}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((ex) => {
              const isArchived = ex.isActive === false;
              return (
                <tr key={ex.id}>
                  <td>
                    <strong>{ex.nameFa}</strong>
                    <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>
                      {ex.nameEn}
                    </div>
                  </td>
                  <td>
                    {(ex.primaryMuscles || [])
                      .map((m) => exerciseService.getLabel("muscle", m, language))
                      .join(isRtl ? "، " : ", ")}
                  </td>
                  <td>
                    {(ex.equipment || [])
                      .map((eq) => exerciseService.getLabel("equipment", eq, language))
                      .join(isRtl ? "، " : ", ")}
                  </td>
                  <td>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12 }}>
                      <span>
                        <Film size={12} style={{ verticalAlign: "middle" }} />{" "}
                        {ex.animationUrl
                          ? isRtl
                            ? "GIF/MP4 اختصاصی"
                            : "Custom GIF/Video"
                          : isRtl
                          ? "انیمیشن متوالی پیش‌فرض"
                          : "Sequential SVG"}
                      </span>
                      <span>
                        <Link2 size={12} style={{ verticalAlign: "middle" }} />{" "}
                        {ex.tutorialUrl
                          ? isRtl
                            ? "لینک آموزش ثبت‌شده"
                            : "Tutorial Linked"
                          : isRtl
                          ? "بدون لینک ویدئو"
                          : "No Tutorial URL"}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`member-status ${
                        isArchived ? "status-warning" : "status-success"
                      }`}
                    >
                      {isArchived
                        ? isRtl
                          ? "آرشیوشده"
                          : "Archived"
                        : isRtl
                        ? "فعال"
                        : "Active"}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="chic-btn chic-btn-ghost btn-sm"
                        onClick={() => openEditModal(ex)}
                      >
                        <Edit3 size={14} />
                        <span>{isRtl ? "ویرایش" : "Edit"}</span>
                      </button>

                      <button
                        type="button"
                        className="chic-btn chic-btn-ghost btn-sm"
                        onClick={() => handleToggleArchive(ex)}
                      >
                        {isArchived ? <RotateCcw size={14} /> : <Archive size={14} />}
                        <span>
                          {isArchived
                            ? isRtl
                              ? "بازیابی"
                              : "Restore"
                            : isRtl
                            ? "غیرفعال (آرشیو)"
                            : "Archive"}
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Exercise Modal */}
      {modalOpen && (
        <div className="exlib-modal-backdrop" onClick={() => setModalOpen(false)}>
          <div
            className="exlib-modal-panel exlib-admin-modal"
            onClick={(e) => e.stopPropagation()}
            dir={isRtl ? "rtl" : "ltr"}
          >
            <div className="exlib-modal-header">
              <h2>
                {form.id
                  ? isRtl
                    ? `ویرایش حرکت: ${form.nameFa}`
                    : `Edit Exercise: ${form.nameEn}`
                  : isRtl
                  ? "افزودن حرکت جدید به کتابخانه"
                  : "Add New Exercise"}
              </h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form className="exlib-admin-form" onSubmit={handleSubmit}>
              <div className="exlib-admin-preview-row">
                <div className="exlib-admin-preview-box">
                  <ExerciseMotionViewer
                    exercise={{
                      ...form,
                      id: form.id || "preview",
                    }}
                    isRtl={isRtl}
                    compact
                    showControls
                  />
                </div>
                <div className="exlib-admin-media-inputs">
                  <label>
                    {isRtl ? "آدرس GIF یا ویدئوی حرکت (animationUrl)" : "Motion Asset URL (GIF / MP4 / WebM)"}
                    <input
                      dir="ltr"
                      value={form.animationUrl}
                      onChange={(e) => setForm({ ...form, animationUrl: e.target.value })}
                      placeholder="/media/exercises/bench-press.gif"
                    />
                  </label>
                  <label>
                    {isRtl ? "تصویر جایگزین ثابت (thumbnailUrl)" : "Static Fallback Image URL"}
                    <input
                      dir="ltr"
                      value={form.thumbnailUrl}
                      onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })}
                      placeholder="/media/exercises/bench-press-thumb.png"
                    />
                  </label>
                  <label>
                    {isRtl ? "لینک آموزش ویدئویی یا مرجع (tutorialUrl)" : "Official Tutorial Link (URL)"}
                    <input
                      dir="ltr"
                      value={form.tutorialUrl}
                      onChange={(e) => setForm({ ...form, tutorialUrl: e.target.value })}
                      placeholder="https://www.acefitness.org/resources/everyone/exercise-library/"
                    />
                  </label>
                </div>
              </div>

              <div className="exlib-admin-grid-2">
                <label>
                  {isRtl ? "نام فارسی حرکت *" : "Persian Name *"}
                  <input
                    value={form.nameFa}
                    onChange={(e) => setForm({ ...form, nameFa: e.target.value })}
                    required
                  />
                </label>
                <label>
                  {isRtl ? "نام انگلیسی حرکت *" : "English Name *"}
                  <input
                    dir="ltr"
                    value={form.nameEn}
                    onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
                    required
                  />
                </label>
                <label>
                  {isRtl ? "بخش بدن" : "Body Part"}
                  <select
                    value={form.bodyPart}
                    onChange={(e) => setForm({ ...form, bodyPart: e.target.value })}
                  >
                    {taxonomy.bodyParts.map((bp) => (
                      <option key={bp.id} value={bp.id}>
                        {isRtl ? bp.labelFa : bp.labelEn}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {isRtl ? "سطح دشواری" : "Difficulty"}
                  <select
                    value={form.difficulty}
                    onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                  >
                    {taxonomy.difficulties.map((df) => (
                      <option key={df.id} value={df.id}>
                        {isRtl ? df.labelFa : df.labelEn}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {isRtl ? "رشته ورزشی" : "Sport Discipline"}
                  <select
                    value={form.sportDiscipline}
                    onChange={(e) => setForm({ ...form, sportDiscipline: e.target.value })}
                  >
                    {taxonomy.sportDisciplines.map((sd) => (
                      <option key={sd.id} value={sd.id}>
                        {isRtl ? sd.labelFa : sd.labelEn}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {isRtl ? "نوع حرکت" : "Exercise Type"}
                  <select
                    value={form.exerciseType}
                    onChange={(e) => setForm({ ...form, exerciseType: e.target.value })}
                  >
                    {taxonomy.exerciseTypes.map((et) => (
                      <option key={et.id} value={et.id}>
                        {isRtl ? et.labelFa : et.labelEn}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {isRtl ? "الگوی انیمیشن متوالی پیش‌فرض" : "Sequential Animation Archetype"}
                  <select
                    value={form.motionPattern}
                    onChange={(e) => setForm({ ...form, motionPattern: e.target.value })}
                  >
                    {MOTION_PATTERNS.map((mp) => (
                      <option key={mp.id} value={mp.id}>
                        {isRtl ? mp.labelFa : mp.labelEn}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="exlib-admin-checkbox-section">
                <span>{isRtl ? "گروه(های) عضلانی هدف:" : "Primary Muscle Groups:"}</span>
                <div className="exlib-check-chips">
                  {taxonomy.muscleGroups.map((m) => (
                    <label key={m.id} className="exlib-check-chip">
                      <input
                        type="checkbox"
                        checked={form.primaryMuscles.includes(m.id)}
                        onChange={() => toggleArrayValue("primaryMuscles", m.id)}
                      />
                      <span>{isRtl ? m.labelFa : m.labelEn}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="exlib-admin-checkbox-section">
                <span>{isRtl ? "تجهیزات مورد نیاز:" : "Equipment Needed:"}</span>
                <div className="exlib-check-chips">
                  {taxonomy.equipment.map((eq) => (
                    <label key={eq.id} className="exlib-check-chip">
                      <input
                        type="checkbox"
                        checked={form.equipment.includes(eq.id)}
                        onChange={() => toggleArrayValue("equipment", eq.id)}
                      />
                      <span>{isRtl ? eq.labelFa : eq.labelEn}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="exlib-admin-grid-2">
                <label>
                  {isRtl ? "توضیحات فارسی" : "Persian Description"}
                  <textarea
                    rows="2"
                    value={form.descriptionFa}
                    onChange={(e) => setForm({ ...form, descriptionFa: e.target.value })}
                  />
                </label>
                <label>
                  {isRtl ? "توضیحات انگلیسی" : "English Description"}
                  <textarea
                    rows="2"
                    dir="ltr"
                    value={form.descriptionEn}
                    onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })}
                  />
                </label>
                <label>
                  {isRtl ? "مراحل اجرای فارسی (هر خط یک مرحله)" : "Persian Steps (one per line)"}
                  <textarea
                    rows="3"
                    value={form.instructionsFa}
                    onChange={(e) => setForm({ ...form, instructionsFa: e.target.value })}
                  />
                </label>
                <label>
                  {isRtl ? "مراحل اجرای انگلیسی (هر خط یک مرحله)" : "English Steps (one per line)"}
                  <textarea
                    rows="3"
                    dir="ltr"
                    value={form.instructionsEn}
                    onChange={(e) => setForm({ ...form, instructionsEn: e.target.value })}
                  />
                </label>
                <label>
                  {isRtl ? "نکته ایمنی (فارسی)" : "Safety Notes (Persian)"}
                  <input
                    value={form.safetyNotesFa}
                    onChange={(e) => setForm({ ...form, safetyNotesFa: e.target.value })}
                  />
                </label>
                <label>
                  {isRtl ? "نکته ایمنی (انگلیسی)" : "Safety Notes (English)"}
                  <input
                    dir="ltr"
                    value={form.safetyNotesEn}
                    onChange={(e) => setForm({ ...form, safetyNotesEn: e.target.value })}
                  />
                </label>
              </div>

              <div className="exlib-admin-form-footer">
                <button type="submit" className="btn btn-primary">
                  <CheckCircle2 size={16} />
                  <span>{form.id ? (isRtl ? "ذخیره ویرایش" : "Save Changes") : (isRtl ? "ثبت حرکت" : "Create Exercise")}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setModalOpen(false)}
                >
                  {isRtl ? "انصراف" : "Cancel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
