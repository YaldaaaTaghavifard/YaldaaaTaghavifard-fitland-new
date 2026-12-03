import { useMemo, useState } from "react";
import { X, Search, Plus, Eye, RotateCcw } from "lucide-react";
import { exerciseService } from "../../services/exerciseService";
import ExerciseMotionViewer from "./ExerciseMotionViewer";
import ExerciseDetailsModal from "./ExerciseDetailsModal";

export default function ExercisePickerModal({
  isOpen,
  onClose,
  onPick,
  initialMuscle = "all",
  mode = "add", // "add" | "swap"
  language = "fa",
  isRtl = true,
}) {
  const [search, setSearch] = useState("");
  const [muscle, setMuscle] = useState(initialMuscle || "all");
  const [equipment, setEquipment] = useState("all");
  const [bodyPart, setBodyPart] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [previewExercise, setPreviewExercise] = useState(null);

  const exercises = useMemo(
    () =>
      exerciseService.filterExercises({
        search,
        primaryMuscle: muscle,
        equipment,
        bodyPart,
        difficulty,
        sortBy: "name",
        includeInactive: false,
        lang: language,
      }),
    [search, muscle, equipment, bodyPart, difficulty, language]
  );

  if (!isOpen) return null;

  const { taxonomy } = exerciseService;

  const resetFilters = () => {
    setSearch("");
    setMuscle("all");
    setEquipment("all");
    setBodyPart("all");
    setDifficulty("all");
  };

  return (
    <>
      <div className="exlib-modal-backdrop" onClick={onClose}>
        <div
          className="exlib-modal-panel exlib-picker-panel"
          onClick={(e) => e.stopPropagation()}
          dir={isRtl ? "rtl" : "ltr"}
        >
          <div className="exlib-modal-header">
            <div>
              <span className="exlib-modal-kicker">
                {mode === "swap"
                  ? isRtl
                    ? "جایگزینی هوشمند حرکت"
                    : "Swap Similar Exercise"
                  : isRtl
                  ? "کتابخانه حرکات فیت‌لند"
                  : "FitLand Exercise Library"}
              </span>
              <h2>
                {mode === "swap"
                  ? isRtl
                    ? "انتخاب حرکت جایگزین"
                    : "Select Replacement Exercise"
                  : isRtl
                  ? "افزودن حرکت به برنامه تمرینی"
                  : "Pick Exercise for Training Plan"}
              </h2>
            </div>
            <button type="button" className="modal-close-btn" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          <div className="exlib-picker-filters">
            <div className="exlib-search-input">
              <Search size={16} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  isRtl
                    ? "جست‌وجوی نام فارسی یا انگلیسی حرکت..."
                    : "Search Persian or English exercise name..."
                }
              />
            </div>

            <select value={muscle} onChange={(e) => setMuscle(e.target.value)}>
              <option value="all">
                {isRtl ? "همه گروه‌های عضلانی" : "All Muscle Groups"}
              </option>
              {taxonomy.muscleGroups.map((m) => (
                <option key={m.id} value={m.id}>
                  {isRtl ? m.labelFa : m.labelEn}
                </option>
              ))}
            </select>

            <select value={equipment} onChange={(e) => setEquipment(e.target.value)}>
              <option value="all">
                {isRtl ? "همه وسایل" : "All Equipment"}
              </option>
              {taxonomy.equipment.map((eq) => (
                <option key={eq.id} value={eq.id}>
                  {isRtl ? eq.labelFa : eq.labelEn}
                </option>
              ))}
            </select>

            <select value={bodyPart} onChange={(e) => setBodyPart(e.target.value)}>
              <option value="all">
                {isRtl ? "همه بخش‌های بدن" : "All Body Parts"}
              </option>
              {taxonomy.bodyParts.map((bp) => (
                <option key={bp.id} value={bp.id}>
                  {isRtl ? bp.labelFa : bp.labelEn}
                </option>
              ))}
            </select>

            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              <option value="all">
                {isRtl ? "همه سطوح" : "All Levels"}
              </option>
              {taxonomy.difficulties.map((d) => (
                <option key={d.id} value={d.id}>
                  {isRtl ? d.labelFa : d.labelEn}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="exlib-reset-btn"
              onClick={resetFilters}
            >
              <RotateCcw size={14} />
              <span>{isRtl ? "پاک کردن" : "Clear"}</span>
            </button>
          </div>

          <div className="exlib-picker-count">
            {isRtl
              ? `${exercises.length} حرکت قابل انتخاب`
              : `${exercises.length} available exercises`}
          </div>

          <div className="exlib-picker-grid">
            {exercises.length === 0 ? (
              <div className="exlib-empty-box">
                <p>
                  {isRtl
                    ? "حرکتی با این فیلترها پیدا نشد."
                    : "No exercises match your current filters."}
                </p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={resetFilters}
                >
                  {isRtl ? "نمایش همه حرکات" : "Reset Filters"}
                </button>
              </div>
            ) : (
              exercises.map((ex) => (
                <article key={ex.id} className="exlib-picker-card">
                  <ExerciseMotionViewer
                    exercise={ex}
                    isRtl={isRtl}
                    compact
                    showControls={false}
                  />
                  <div className="exlib-picker-card-body">
                    <h4>{isRtl ? ex.nameFa : ex.nameEn}</h4>
                    <small>{isRtl ? ex.nameEn : ex.nameFa}</small>
                    <p className="exlib-picker-meta">
                      {ex.primaryMuscles
                        .map((m) => exerciseService.getLabel("muscle", m, language))
                        .join("، ")}{" "}
                      ·{" "}
                      {ex.equipment
                        .map((eq) => exerciseService.getLabel("equipment", eq, language))
                        .join("، ")}{" "}
                      · {exerciseService.getLabel("difficulty", ex.difficulty, language)}
                    </p>
                    <div className="exlib-picker-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onPick(ex)}
                      >
                        <Plus size={14} />
                        <span>
                          {mode === "swap"
                            ? isRtl
                              ? "جایگزینی"
                              : "Replace"
                            : isRtl
                            ? "افزودن"
                            : "Add"}
                        </span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setPreviewExercise(ex)}
                      >
                        <Eye size={14} />
                        <span>{isRtl ? "جزئیات" : "Details"}</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>

      <ExerciseDetailsModal
        exercise={previewExercise}
        isOpen={Boolean(previewExercise)}
        onClose={() => setPreviewExercise(null)}
        onSelectExercise={(nextEx) => setPreviewExercise(nextEx)}
        language={language}
        isRtl={isRtl}
        footerAction={
          previewExercise ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onPick(previewExercise);
                setPreviewExercise(null);
              }}
            >
              <Plus size={16} />
              <span>
                {mode === "swap"
                  ? isRtl
                    ? "جایگزین کردن این حرکت"
                    : "Use as Replacement"
                  : isRtl
                  ? "افزودن این حرکت به برنامه"
                  : "Add Exercise to Routine"}
              </span>
            </button>
          ) : null
        }
      />
    </>
  );
}
