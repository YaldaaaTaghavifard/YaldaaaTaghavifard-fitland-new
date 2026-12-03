import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Search,
  RotateCcw,
  Dumbbell,
  Eye,
  PlayCircle,
  VideoOff,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { exerciseService } from "../../services/exerciseService";
import ExerciseMotionViewer from "../../components/exercises/ExerciseMotionViewer";
import ExerciseDetailsModal from "../../components/exercises/ExerciseDetailsModal";

const PAGE_SIZE = 12;

export default function ExercisesPage() {
  const { id: routeExerciseId } = useParams();
  const { language, isRtl, formatNumber } = useLanguage();

  const [search, setSearch] = useState("");
  const [primaryMuscle, setPrimaryMuscle] = useState("all");
  const [equipment, setEquipment] = useState("all");
  const [sportDiscipline, setSportDiscipline] = useState("all");
  const [bodyPart, setBodyPart] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [exerciseType, setExerciseType] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [page, setPage] = useState(1);
  const [refreshTick, setRefreshTick] = useState(0);
  const [selectedExercise, setSelectedExercise] = useState(() =>
    routeExerciseId ? exerciseService.getExerciseById(routeExerciseId) : null
  );

  useEffect(() => {
    const sync = () => setRefreshTick((v) => v + 1);
    window.addEventListener("fitland_data_change", sync);
    return () => window.removeEventListener("fitland_data_change", sync);
  }, []);

  useEffect(() => {
    if (routeExerciseId) {
      const found = exerciseService.getExerciseById(routeExerciseId);
      if (found) setSelectedExercise(found);
    }
  }, [routeExerciseId]);

  const { taxonomy } = exerciseService;

  const filteredExercises = useMemo(
    () => {
      void refreshTick;
      return exerciseService.filterExercises({
        search,
        primaryMuscle,
        equipment,
        sportDiscipline,
        bodyPart,
        difficulty,
        exerciseType,
        sortBy,
        includeInactive: false,
        lang: language,
      });
    },
    [
      search,
      primaryMuscle,
      equipment,
      sportDiscipline,
      bodyPart,
      difficulty,
      exerciseType,
      sortBy,
      language,
      refreshTick,
    ]
  );

  useEffect(() => {
    setPage(1);
  }, [
    search,
    primaryMuscle,
    equipment,
    sportDiscipline,
    bodyPart,
    difficulty,
    exerciseType,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredExercises.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedExercises = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredExercises.slice(start, start + PAGE_SIZE);
  }, [filteredExercises, safePage]);

  const hasActiveFilters =
    search.trim() !== "" ||
    primaryMuscle !== "all" ||
    equipment !== "all" ||
    sportDiscipline !== "all" ||
    bodyPart !== "all" ||
    difficulty !== "all" ||
    exerciseType !== "all";

  const clearFilters = () => {
    setSearch("");
    setPrimaryMuscle("all");
    setEquipment("all");
    setSportDiscipline("all");
    setBodyPart("all");
    setDifficulty("all");
    setExerciseType("all");
    setSortBy("name");
    setPage(1);
  };

  return (
    <div className="exlib-page">
      <div className="container">
        <header className="exlib-hero">
          <span className="exlib-eyebrow">
            {isRtl
              ? "بانک جامع حرکات ورزشی فیت‌لند"
              : "FitLand Biomechanical Movement Directory"}
          </span>
          <h1>
            {isRtl
              ? "کتابخانه حرکات ورزشی | Exercise Library"
              : "Exercise Library | کتابخانه حرکات ورزشی"}
          </h1>
          <p>
            {isRtl
              ? "جست‌وجو و فیلتر علمی حرکات بر اساس عضله هدف، وسیله ورزشی، بخش بدن، رشته و سطح دشواری همراه با نمایش متحرک اجرا و نکات ایمنی؛ متصل به برنامه تمرینی مربیان."
              : "Search and filter movements by target muscle, equipment, body zone, discipline, and difficulty with animated form previews—connected directly to Coach & Member workout plans."}
          </p>
        </header>

        {/* Interactive Multi-Filter Toolbar */}
        <section className="exlib-filter-box" aria-label={isRtl ? "فیلتر حرکات" : "Exercise filters"}>
          <div className="exlib-filter-top">
            <div className="exlib-search-main">
              <label htmlFor="exlib-search-input">
                {isRtl ? "جست‌وجو (فارسی یا انگلیسی)" : "Search (Persian or English)"}
              </label>
              <div className="exlib-search-field">
                <Search size={18} />
                <input
                  id="exlib-search-input"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={
                    isRtl
                      ? "نام حرکت، عضله یا وسیله (مثلاً پرس سینه یا Squat)..."
                      : "Exercise, muscle, or equipment (e.g. Bench Press or اسکوات)..."
                  }
                />
              </div>
            </div>

            <div className="exlib-filter-group">
              <label htmlFor="exlib-muscle">
                {isRtl ? "گروه عضلانی" : "Muscle Group"}
              </label>
              <select
                id="exlib-muscle"
                value={primaryMuscle}
                onChange={(e) => setPrimaryMuscle(e.target.value)}
              >
                <option value="all">
                  {isRtl ? "همه گروه‌های عضلانی" : "All Muscle Groups"}
                </option>
                {taxonomy.muscleGroups.map((m) => (
                  <option key={m.id} value={m.id}>
                    {isRtl ? m.labelFa : m.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="exlib-filter-group">
              <label htmlFor="exlib-equipment">
                {isRtl ? "وسیله ورزشی" : "Equipment"}
              </label>
              <select
                id="exlib-equipment"
                value={equipment}
                onChange={(e) => setEquipment(e.target.value)}
              >
                <option value="all">
                  {isRtl ? "همه وسایل" : "All Equipment"}
                </option>
                {taxonomy.equipment.map((eq) => (
                  <option key={eq.id} value={eq.id}>
                    {isRtl ? eq.labelFa : eq.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="exlib-filter-group">
              <label htmlFor="exlib-discipline">
                {isRtl ? "رشته ورزشی" : "Discipline"}
              </label>
              <select
                id="exlib-discipline"
                value={sportDiscipline}
                onChange={(e) => setSportDiscipline(e.target.value)}
              >
                <option value="all">
                  {isRtl ? "همه رشته‌های ورزشی" : "All Disciplines"}
                </option>
                {taxonomy.sportDisciplines.map((d) => (
                  <option key={d.id} value={d.id}>
                    {isRtl ? d.labelFa : d.labelEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="exlib-filter-bottom">
            <div className="exlib-filter-group">
              <label htmlFor="exlib-bodypart">
                {isRtl ? "بخش بدن" : "Body Part"}
              </label>
              <select
                id="exlib-bodypart"
                value={bodyPart}
                onChange={(e) => setBodyPart(e.target.value)}
              >
                <option value="all">
                  {isRtl ? "همه بخش‌های بدن" : "All Body Parts"}
                </option>
                {taxonomy.bodyParts.map((bp) => (
                  <option key={bp.id} value={bp.id}>
                    {isRtl ? bp.labelFa : bp.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="exlib-filter-group">
              <label htmlFor="exlib-difficulty">
                {isRtl ? "سطح دشواری" : "Difficulty"}
              </label>
              <select
                id="exlib-difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option value="all">
                  {isRtl ? "همه سطوح" : "All Difficulty Levels"}
                </option>
                {taxonomy.difficulties.map((df) => (
                  <option key={df.id} value={df.id}>
                    {isRtl ? df.labelFa : df.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="exlib-filter-group">
              <label htmlFor="exlib-type">
                {isRtl ? "نوع حرکت" : "Movement Type"}
              </label>
              <select
                id="exlib-type"
                value={exerciseType}
                onChange={(e) => setExerciseType(e.target.value)}
              >
                <option value="all">
                  {isRtl ? "همه انواع حرکت" : "All Movement Types"}
                </option>
                {taxonomy.exerciseTypes.map((et) => (
                  <option key={et.id} value={et.id}>
                    {isRtl ? et.labelFa : et.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="exlib-filter-group">
              <label htmlFor="exlib-sort">
                {isRtl ? "مرتب‌سازی" : "Sort By"}
              </label>
              <select
                id="exlib-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">
                  {isRtl ? "نام حرکت (الفبا)" : "Exercise Name (A–Z)"}
                </option>
                <option value="difficulty_asc">
                  {isRtl ? "سطح: مبتدی به پیشرفته" : "Difficulty: Beginner to Advanced"}
                </option>
                <option value="difficulty_desc">
                  {isRtl ? "سطح: پیشرفته به مبتدی" : "Difficulty: Advanced to Beginner"}
                </option>
              </select>
            </div>

            <div className="exlib-filter-reset-cell">
              <button
                type="button"
                className="btn btn-outline exlib-clear-btn"
                onClick={clearFilters}
                disabled={!hasActiveFilters && sortBy === "name"}
              >
                <RotateCcw size={15} />
                <span>{isRtl ? "پاک کردن فیلترها" : "Clear Filters"}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Results Meta & Page Info */}
        <div className="exlib-results-bar">
          <div className="exlib-results-count">
            <SlidersHorizontal size={16} />
            <strong>
              {isRtl
                ? `${formatNumber(filteredExercises.length)} حرکت · صفحه ${formatNumber(safePage)} از ${formatNumber(totalPages)}`
                : `${formatNumber(filteredExercises.length)} exercises · Page ${formatNumber(safePage)} of ${formatNumber(totalPages)}`}
            </strong>
          </div>
        </div>

        {/* Exercise Grid or Empty State */}
        {paginatedExercises.length === 0 ? (
          <div className="exlib-empty-state">
            <Dumbbell size={40} />
            <h2>
              {isRtl
                ? "حرکتی مطابق فیلترهای انتخابی یافت نشد"
                : "No Exercises Match Your Filters"}
            </h2>
            <p>
              {isRtl
                ? "لطفاً عبارت جست‌وجو یا ترکیب فیلترهای گروه عضلانی، وسیله و سطح دشواری را تغییر دهید."
                : "Try broadening your search keywords or clearing one of the active filters."}
            </p>
            <button type="button" className="btn btn-primary" onClick={clearFilters}>
              <RotateCcw size={16} />
              <span>{isRtl ? "پاک کردن همه فیلترها" : "Reset All Filters"}</span>
            </button>
          </div>
        ) : (
          <div className="exlib-grid">
            {paginatedExercises.map((ex) => {
              const hasTutorial = Boolean(ex.tutorialUrl?.trim());
              const targetMuscles = (ex.primaryMuscles || [])
                .map((m) => exerciseService.getLabel("muscle", m, language))
                .join(isRtl ? "، " : ", ");
              const auxMuscles = (ex.secondaryMuscles || []).length
                ? ex.secondaryMuscles
                    .map((m) => exerciseService.getLabel("muscle", m, language))
                    .join(isRtl ? "، " : ", ")
                : isRtl
                ? "ندارد"
                : "None";
              const equipText = (ex.equipment || [])
                .map((eq) => exerciseService.getLabel("equipment", eq, language))
                .join(isRtl ? "، " : ", ");
              const diffText = exerciseService.getLabel("difficulty", ex.difficulty, language);
              const typeText = exerciseService.getLabel("type", ex.exerciseType, language);

              return (
                <article
                  key={ex.id}
                  className="exlib-card"
                  onClick={() => setSelectedExercise(ex)}
                >
                  <div
                    className="exlib-card-media"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExerciseMotionViewer
                      exercise={ex}
                      isRtl={isRtl}
                      showControls
                    />
                  </div>

                  <div className="exlib-card-body">
                    <div className="exlib-card-titles">
                      <h3>{ex.nameFa}</h3>
                      <span className="exlib-card-en" dir="ltr">
                        {ex.nameEn}
                      </span>
                    </div>

                    <div className="exlib-card-meta-line">
                      <span>
                        <strong>{isRtl ? "عضله هدف: " : "Target: "}</strong>
                        {targetMuscles}
                      </span>
                      <span>
                        <strong>{isRtl ? "عضلات کمکی: " : "Secondary: "}</strong>
                        {auxMuscles}
                      </span>
                      <span>
                        <strong>{isRtl ? "وسیله: " : "Equipment: "}</strong>
                        {equipText}
                      </span>
                      <span>
                        <strong>{isRtl ? "سطح: " : "Level: "}</strong>
                        {diffText} · <strong>{isRtl ? "نوع: " : "Type: "}</strong>
                        {typeText}
                      </span>
                    </div>

                    <div
                      className="exlib-card-actions"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setSelectedExercise(ex)}
                      >
                        <Eye size={14} />
                        <span>{isRtl ? "مشاهده جزئیات" : "View Details"}</span>
                      </button>

                      {hasTutorial ? (
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setSelectedExercise(ex)}
                        >
                          <PlayCircle size={14} />
                          <span>{isRtl ? "مشاهده آموزش" : "Watch Tutorial"}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="exlib-btn-muted btn-sm"
                          onClick={() => setSelectedExercise(ex)}
                          title={
                            isRtl
                              ? "ویدئوی آموزشی هنوز ثبت نشده است (راهنمای گام‌به‌گام موجود است)"
                              : "Video not registered yet (step guide available)"
                          }
                        >
                          <VideoOff size={14} />
                          <span>{isRtl ? "آموزش متنی" : "Step Guide"}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            className="exlib-pagination"
            aria-label={isRtl ? "صفحه‌بندی حرکات" : "Exercise pagination"}
          >
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
              <span>{isRtl ? "صفحه قبل" : "Previous"}</span>
            </button>

            <div className="exlib-page-numbers">
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`exlib-page-num ${num === safePage ? "active" : ""}`}
                  onClick={() => setPage(num)}
                >
                  {formatNumber(num)}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              <span>{isRtl ? "صفحه بعد" : "Next"}</span>
              {isRtl ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </button>
          </nav>
        )}
      </div>

      <ExerciseDetailsModal
        exercise={selectedExercise}
        isOpen={Boolean(selectedExercise)}
        onClose={() => setSelectedExercise(null)}
        onSelectExercise={(nextEx) => setSelectedExercise(nextEx)}
        language={language}
        isRtl={isRtl}
      />
    </div>
  );
}
