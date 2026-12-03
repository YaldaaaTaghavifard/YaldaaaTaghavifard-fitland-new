import {
  X,
  ExternalLink,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  PlayCircle,
  Dumbbell,
  RefreshCw,
  VideoOff,
  FolderOpen,
} from "lucide-react";
import ExerciseMotionViewer from "./ExerciseMotionViewer";
import { exerciseService } from "../../services/exerciseService";

export default function ExerciseDetailsModal({
  exercise,
  isOpen,
  onClose,
  onSelectExercise,
  language = "fa",
  isRtl = true,
  footerAction = null,
}) {
  if (!isOpen || !exercise) return null;

  const title = isRtl ? exercise.nameFa : exercise.nameEn;
  const subTitle = isRtl ? exercise.nameEn : exercise.nameFa;
  const description = isRtl ? exercise.descriptionFa : exercise.descriptionEn;
  const startingPos = isRtl
    ? exercise.startingPositionFa
    : exercise.startingPositionEn;
  const instructions = isRtl
    ? exercise.instructionsFa || []
    : exercise.instructionsEn || [];
  const mistakes = isRtl
    ? exercise.commonMistakesFa || []
    : exercise.commonMistakesEn || [];
  const safety = isRtl ? exercise.safetyNotesFa : exercise.safetyNotesEn;

  const alternatives = exerciseService.getAlternatives(exercise);
  const similar = exerciseService.getSimilarExercises(exercise, 4);
  const hasTutorialUrl = Boolean(exercise.tutorialUrl?.trim());

  return (
    <div className="exlib-modal-backdrop" onClick={onClose}>
      <div
        className="exlib-modal-panel"
        onClick={(e) => e.stopPropagation()}
        dir={isRtl ? "rtl" : "ltr"}
      >
        <div className="exlib-modal-header">
          <div>
            <span className="exlib-modal-kicker">
              {exerciseService.getLabel("bodyPart", exercise.bodyPart, language)} ·{" "}
              {exerciseService.getLabel("difficulty", exercise.difficulty, language)} ·{" "}
              {exerciseService.getLabel("type", exercise.exerciseType, language)}
            </span>
            <h2>{title}</h2>
            <p className="exlib-modal-sub">{subTitle}</p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label={isRtl ? "بستن پنجره" : "Close modal"}
          >
            <X size={20} />
          </button>
        </div>

        <div className="exlib-modal-body">
          <div className="exlib-details-top">
            <div className="exlib-details-media">
              <ExerciseMotionViewer
                exercise={exercise}
                isRtl={isRtl}
                large
                showControls
              />
              <div className="exlib-gif-path-hint">
                <FolderOpen size={13} />
                <span>
                  {exercise.animationUrl
                    ? isRtl
                      ? "فایل رسانه فعال متصل است."
                      : "Custom motion asset linked."
                    : isRtl
                    ? `مسیر پیشنهادی افزودن GIF واقعی: ${exercise.suggestedGifPath}`
                    : `Drop real GIF asset at: ${exercise.suggestedGifPath}`}
                </span>
              </div>
            </div>

            <div className="exlib-details-overview">
              <p className="exlib-details-desc">{description}</p>

              <dl className="exlib-spec-dl">
                <div>
                  <dt>{isRtl ? "عضله هدف:" : "Primary Muscle:"}</dt>
                  <dd>
                    {(exercise.primaryMuscles || [])
                      .map((m) => exerciseService.getLabel("muscle", m, language))
                      .join(isRtl ? "، " : ", ")}
                  </dd>
                </div>
                <div>
                  <dt>{isRtl ? "عضلات کمکی:" : "Secondary Muscles:"}</dt>
                  <dd>
                    {(exercise.secondaryMuscles || []).length
                      ? exercise.secondaryMuscles
                          .map((m) => exerciseService.getLabel("muscle", m, language))
                          .join(isRtl ? "، " : ", ")
                      : isRtl
                      ? "بدون عضله کمکی مجزا"
                      : "Minimal / Core stabilization"}
                  </dd>
                </div>
                <div>
                  <dt>{isRtl ? "تجهیزات:" : "Equipment:"}</dt>
                  <dd>
                    <Dumbbell size={14} />{" "}
                    {(exercise.equipment || [])
                      .map((eq) => exerciseService.getLabel("equipment", eq, language))
                      .join(isRtl ? "، " : ", ")}
                  </dd>
                </div>
                <div>
                  <dt>{isRtl ? "رشته ورزشی:" : "Discipline:"}</dt>
                  <dd>
                    {exerciseService.getLabel(
                      "discipline",
                      exercise.sportDiscipline,
                      language
                    )}
                  </dd>
                </div>
              </dl>

              {/* Tutorial Video Box */}
              <div className="exlib-tutorial-box">
                <div className="exlib-tutorial-box-head">
                  <PlayCircle size={18} />
                  <strong>
                    {isRtl ? "منبع آموزش ویدئویی حرکت" : "Exercise Video Tutorial"}
                  </strong>
                </div>
                {hasTutorialUrl ? (
                  <a
                    href={exercise.tutorialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <ExternalLink size={15} />
                    <span>
                      {isRtl
                        ? "مشاهده راهنمای رسمی حرکت (منبع معتبر)"
                        : "Open Verified Exercise Tutorial"}
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="exlib-tutorial-disabled"
                    disabled
                  >
                    <VideoOff size={15} />
                    <span>
                      {isRtl
                        ? "ویدئوی آموزشی هنوز ثبت نشده است"
                        : "Tutorial video not registered yet"}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Form & Execution Steps */}
          <div className="exlib-details-columns">
            <div className="exlib-detail-section">
              <h3>
                <CheckCircle2 size={17} />
                <span>{isRtl ? "وضعیت شروع و مراحل اجرا" : "Starting Posture & Steps"}</span>
              </h3>
              {startingPos && (
                <p className="exlib-starting-pos">
                  <strong>{isRtl ? "وضعیت شروع: " : "Starting Position: "}</strong>
                  {startingPos}
                </p>
              )}
              <ol className="exlib-steps-list">
                {instructions.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="exlib-detail-section">
              <h3>
                <AlertTriangle size={17} />
                <span>{isRtl ? "اشتباهات رایج و نکات ایمنی" : "Common Mistakes & Safety"}</span>
              </h3>
              {mistakes.length > 0 && (
                <ul className="exlib-mistakes-list">
                  {mistakes.map((m, idx) => (
                    <li key={idx}>{m}</li>
                  ))}
                </ul>
              )}
              {safety && (
                <div className="exlib-safety-callout">
                  <ShieldCheck size={17} />
                  <p>{safety}</p>
                </div>
              )}
            </div>
          </div>

          {/* Alternatives & Similar */}
          {(alternatives.length > 0 || similar.length > 0) && (
            <div className="exlib-related-section">
              {alternatives.length > 0 && (
                <div className="exlib-related-group">
                  <h4>
                    <RefreshCw size={15} />
                    <span>{isRtl ? "حرکات جایگزین" : "Alternative Exercises"}</span>
                  </h4>
                  <div className="exlib-related-buttons">
                    {alternatives.map((alt) => (
                      <button
                        key={alt.id}
                        type="button"
                        className="exlib-related-chip"
                        onClick={() => onSelectExercise?.(alt)}
                      >
                        {isRtl ? alt.nameFa : alt.nameEn}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {similar.length > 0 && (
                <div className="exlib-related-group">
                  <h4>{isRtl ? "حرکات مشابه" : "Similar Movements"}</h4>
                  <div className="exlib-related-buttons">
                    {similar.map((sim) => (
                      <button
                        key={sim.id}
                        type="button"
                        className="exlib-related-chip"
                        onClick={() => onSelectExercise?.(sim)}
                      >
                        {isRtl ? sim.nameFa : sim.nameEn}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {footerAction && <div className="exlib-modal-footer">{footerAction}</div>}
      </div>
    </div>
  );
}
